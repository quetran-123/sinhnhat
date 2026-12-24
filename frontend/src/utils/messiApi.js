const DEFAULT_PROD_API = import.meta.env.DEV ? '' : 'https://sinhnhat-qrb4.onrender.com';
const API_BASE = (import.meta.env.VITE_API_BASE_URL || DEFAULT_PROD_API).replace(/\/$/, '');
const MESSI_LOCAL_WISHES_KEY = 'sn_messi_5_tuoi_wishes';
const MOM_EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/lamquetran7890@gmail.com';

function readLocal() {
  try {
    const raw = localStorage.getItem(MESSI_LOCAL_WISHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocal(wishes) {
  try {
    localStorage.setItem(MESSI_LOCAL_WISHES_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota errors
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

async function sendWishToEmail(wishText) {
  try {
    const res = await fetchWithTimeout(
      MOM_EMAIL_ENDPOINT,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          'Người gửi': 'Bé Messi (5 tuổi - 24/12/2021)',
          'Điều ước tuổi 5': wishText,
          'Thời gian': new Date().toLocaleString('vi-VN'),
          _subject: '🌠 Điều ước sinh nhật 5 tuổi mới từ Bé Messi!',
          _template: 'table',
          _captcha: 'false',
        }),
      },
      6000
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchMessiWishes() {
  if (!API_BASE) {
    return { wishes: readLocal(), apiOnline: false };
  }

  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/messi/wishes`, {}, 2500);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    saveLocal(data);
    return { wishes: data, apiOnline: true };
  } catch {
    return { wishes: readLocal(), apiOnline: false };
  }
}

export async function submitMessiWish(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Messi hãy viết một điều ước trước khi gửi nha!');
  }

  const emailPromise = sendWishToEmail(trimmed);

  let savedWish = null;
  let apiOnline = false;

  if (API_BASE) {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/api/messi/wishes`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: trimmed, author: 'Bé Messi (5 tuổi)' }),
        },
        3500
      );

      if (res.ok) {
        savedWish = await res.json();
        apiOnline = true;
      }
    } catch {
      // Fallback to local save below
    }
  }

  const emailSent = await emailPromise;

  if (!savedWish) {
    savedWish = {
      id: `messi-${Date.now().toString(36)}`,
      text: trimmed,
      author: 'Bé Messi (5 tuổi)',
      createdAt: new Date().toISOString(),
    };
  }

  const updated = [savedWish, ...readLocal().filter((w) => w.id !== savedWish.id)];
  saveLocal(updated);
  return { wish: savedWish, apiOnline, emailSent };
}
