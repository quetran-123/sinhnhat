const DEFAULT_PROD_API = import.meta.env.DEV ? '' : 'https://sinhnhat-qrb4.onrender.com';
const API_BASE = (import.meta.env.VITE_API_BASE_URL || DEFAULT_PROD_API).replace(/\/$/, '');
const LOCAL_WISHES_KEY = 'sn_tran_ngoc_diep_v25_wishes';

export const DEFAULT_CONFIG = {
  recipientName: 'Trần Ngọc Diệp',
  shortName: 'Anh Diệp',
  age: 25,
  version: 'v25.0.0',
  senderName: 'Gỏi',
  greetingTitle: 'Chúc Mừng Sinh Nhật Anh Diệp!',
  patchNotes: [
    {
      tag: 'FIXED',
      text: 'Xóa sạch mọi bug khó chịu, deadline dí và những ngày mệt mỏi của phiên bản v24.',
    },
    {
      tag: 'ADDED',
      text: 'Nạp đầy năng lượng tích cực, sức khỏe dồi dào, ngủ ngon giấc và nhiều niềm vui bất ngờ.',
    },
    {
      tag: 'UPGRADED',
      text: 'Nâng cấp sự nghiệp thăng hoa, code luôn chạy mượt 0 Errors - 0 Warnings, lương thưởng tăng đều.',
    },
    {
      tag: 'OPTIMIZED',
      text: 'Tối ưu độ đẹp trai, phong độ và hạnh phúc trọn vẹn ở cột mốc tuổi 25 rực rỡ!',
    },
  ],
};

function readLocalWishes() {
  try {
    const raw = localStorage.getItem(LOCAL_WISHES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalWishes(wishes) {
  try {
    localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(wishes));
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

export async function fetchBirthdayConfig() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/birthday-config`);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    return { config: data, apiOnline: true };
  } catch {
    return { config: DEFAULT_CONFIG, apiOnline: false };
  }
}

export async function fetchWishes() {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/wishes`);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    saveLocalWishes(data);
    return { wishes: data, apiOnline: true };
  } catch {
    return { wishes: readLocalWishes(), apiOnline: false };
  }
}

export async function submitWish(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Anh hãy viết một điều ước trước khi gửi nha!');
  }

  try {
    const res = await fetchWithTimeout(
      `${API_BASE}/api/wishes`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, author: 'Trần Ngọc Diệp' }),
      },
      3500
    );

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || 'Không thể lưu điều ước');
    }

    const saved = await res.json();
    const updated = [saved, ...readLocalWishes().filter((w) => w.id !== saved.id)];
    saveLocalWishes(updated);
    return { wish: saved, apiOnline: true };
  } catch (err) {
    // Graceful fallback so the recipient NEVER sees a broken card even if free backend is sleeping
    if (err.name !== 'AbortError' && err.message && err.message.includes('ký tự')) {
      throw err;
    }

    const localWish = {
      id: `local-${Date.now().toString(36)}`,
      text: trimmed,
      author: 'Trần Ngọc Diệp',
      createdAt: new Date().toISOString(),
    };
    const updated = [localWish, ...readLocalWishes()];
    saveLocalWishes(updated);
    return { wish: localWish, apiOnline: false };
  }
}
