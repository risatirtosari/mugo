import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const TTS_CACHE_MAX = 80;
const ttsCache = new Map<string, string>();
const TTS_DISK_CACHE_DIR = path.join(os.tmpdir(), 'magnet-tts-cache');
const TTS_QUOTA_STATE_FILE = path.join(TTS_DISK_CACHE_DIR, 'quota.json');

function getApiKeyFingerprint(): string {
  const apiKey = process.env.GEMINI_API_KEY ?? '';
  if (!apiKey) return '';
  return crypto.createHash('sha256').update(apiKey).digest('hex').slice(0, 12);
}

function readPersistedQuotaUntil(): number {
  try {
    const fingerprint = getApiKeyFingerprint();
    if (!fingerprint || !fs.existsSync(TTS_QUOTA_STATE_FILE)) return 0;
    const raw = fs.readFileSync(TTS_QUOTA_STATE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as { keyFingerprint?: string; exhaustedUntil?: number };
    if (
      parsed.keyFingerprint === fingerprint &&
      typeof parsed.exhaustedUntil === 'number' &&
      parsed.exhaustedUntil > Date.now()
    ) {
      return parsed.exhaustedUntil;
    }
  } catch {
    // Ignore parse/fs errors
  }
  return 0;
}

function writePersistedQuotaUntil(untilMs: number) {
  try {
    const fingerprint = getApiKeyFingerprint();
    if (!fingerprint) return;
    ensureDiskCacheDir();
    fs.writeFileSync(
      TTS_QUOTA_STATE_FILE,
      JSON.stringify({ keyFingerprint: fingerprint, exhaustedUntil: untilMs }),
      'utf8'
    );
  } catch {
    // Ignore write errors
  }
}

let quotaExhaustedUntil = readPersistedQuotaUntil();

function ensureDiskCacheDir() {
  try {
    if (!fs.existsSync(TTS_DISK_CACHE_DIR)) {
      fs.mkdirSync(TTS_DISK_CACHE_DIR, { recursive: true });
    }
  } catch {
    // Ignore filesystem errors in restricted environments
  }
}

function getDiskCachePath(text: string): string {
  const hash = crypto.createHash('sha256').update(text).digest('hex');
  return path.join(TTS_DISK_CACHE_DIR, `${hash}.b64`);
}

function readDiskCache(text: string): string | null {
  try {
    const filePath = getDiskCachePath(text);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf8');
    }
  } catch {
    // Ignore read errors
  }
  return null;
}

function writeDiskCache(text: string, audioBase64: string) {
  try {
    ensureDiskCacheDir();
    fs.writeFileSync(getDiskCachePath(text), audioBase64, 'utf8');
  } catch {
    // Ignore write errors
  }
}

function isQuotaExceededError(status: number, message: string): boolean {
  return status === 429 || message.includes('RESOURCE_EXHAUSTED') || message.includes('"code":429');
}

function parseRetryDelayMs(message: string): number {
  const match = /"retryDelay"\s*:\s*"(\d+)s"/i.exec(message);
  if (match) {
    const seconds = Number(match[1]);
    if (Number.isFinite(seconds) && seconds > 0) {
      return Math.min(24 * 60 * 60 * 1000, Math.max(15 * 60 * 1000, seconds * 1000));
    }
  }
  return 60 * 60 * 1000;
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/tts/status', (_req, res) => {
    const hasApiKey = Boolean(process.env.GEMINI_API_KEY);
    const now = Date.now();
    const quotaExhausted = now < quotaExhaustedUntil;
    res.json({
      available: hasApiKey && !quotaExhausted,
      hasApiKey,
      quotaExhausted,
      retryAfterMs: quotaExhausted ? Math.max(0, quotaExhaustedUntil - now) : 0,
    });
  });

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'Teks narasi wajib diisi.' });
      return;
    }

    const text = rawText.slice(0, 1500);
    const cacheKey = `zephyr-v2:${text}`;
    const cached = ttsCache.get(cacheKey) ?? readDiskCache(cacheKey);
    if (cached) {
      ttsCache.delete(cacheKey);
      ttsCache.set(cacheKey, cached);
      res.json({ audioBase64: cached, mimeType: 'audio/wav', cached: true });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY belum dikonfigurasi pada server.',
      });
      return;
    }

    if (Date.now() < quotaExhaustedUntil) {
      res.status(429).json({
        error:
          'Kuota harian suara AI (Free Tier) sedang penuh. Aplikasi beralih ke suara perangkat; pilih API key berbayar di Settings > Secrets untuk kuota lebih besar.',
        quotaExhausted: true,
      });
      return;
    }

    try {
      const synthesizeWithModel = async (modelName: string) => {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text,
                  speechMetadata: {
                    style:
                      'Bright, youthful, cheerful, friendly Indonesian female elementary school teacher speaking like a joyful educational video narrator: light smiling tone, crisp Indonesian articulation, lively upward inflection on curious questions like "Menarik, bukan?" and "Pernahkah kalian...?", brisk engaging rhythm, warm encouraging energy.',
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Zephyr' },
              },
            },
          },
        });
        return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      };

      let base64Audio: string | undefined;
      try {
        base64Audio = await synthesizeWithModel('gemini-3.8-flash-lite-tts');
      } catch (liteErr: unknown) {
        const liteStatus =
          typeof liteErr === 'object' &&
          liteErr !== null &&
          'status' in liteErr &&
          typeof (liteErr as { status?: unknown }).status === 'number'
            ? (liteErr as { status: number }).status
            : 500;
        const liteMsg = liteErr instanceof Error ? liteErr.message : '';
        if (isQuotaExceededError(liteStatus, liteMsg)) {
          base64Audio = await synthesizeWithModel('gemini-3.8-flash-tts');
        } else {
          throw liteErr;
        }
      }

      if (!base64Audio) {
        res.status(502).json({
          error: 'Model TTS tidak mengembalikan data audio.',
        });
        return;
      }

      if (ttsCache.size >= TTS_CACHE_MAX) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, base64Audio);
      writeDiskCache(cacheKey, base64Audio);

      res.json({ audioBase64: base64Audio, mimeType: 'audio/wav', cached: false });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status?: unknown }).status === 'number'
          ? (err as { status: number }).status
          : 500;
      const message =
        err instanceof Error ? err.message : 'Terjadi kesalahan saat membuat suara narator.';

      if (isQuotaExceededError(status, message)) {
        quotaExhaustedUntil = Date.now() + parseRetryDelayMs(message);
        writePersistedQuotaUntil(quotaExhaustedUntil);
        console.warn('[/api/tts] Free-tier daily quota reached; using device voice fallback.');
        res.status(429).json({
          error:
            'Kuota harian suara AI (Free Tier: 10/hari) sedang penuh. Aplikasi otomatis beralih ke suara perangkat; gunakan API key berbayar di Settings > Secrets untuk kuota lebih besar.',
          quotaExhausted: true,
        });
        return;
      }

      console.error('[/api/tts] Error:', message);
      res.status(status).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build dist/index.html tidak ditemukan.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server Petualangan Magnet berjalan pada http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Gagal menjalankan server:', err);
  process.exit(1);
});
