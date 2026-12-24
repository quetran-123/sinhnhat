const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const MESSI_LOCAL_WISHES_KEY = 'sn_messi_5_tuoi_wishes';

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

async function fetchWithTimeout(url, options = {}, timeoutMs = 2800) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(id);
  }
}

export async function fetchMessiWishes() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/messi/wishes`);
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

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || 'Không thể lưu điều ước');
    }

    const saved = await res.json();
    const updated = [saved, ...readLocal().filter((w) => w.id !== saved.id)];
    saveLocal(updated);
    return { wish: saved, apiOnline: true };
  } catch (err) {
    if (err.name !== 'AbortError' && err.message && err.message.includes('ký tự')) {
      throw err;
    }

    const localWish = {
      id: `messi-${Date.now().toString(36)}`,
      text: trimmed,
      author: 'Bé Messi (5 tuổi)',
      createdAt: new Date().toISOString(),
    };
    const updated = [localWish, ...readLocal()];
    saveLocal(updated);
    return { wish: localWish, apiOnline: false };
  }
}
