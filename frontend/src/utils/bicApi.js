const DEFAULT_PROD_API = import.meta.env.DEV ? '' : 'https://sinhnhat-qrb4.onrender.com';
const API_BASE = (import.meta.env.VITE_API_BASE_URL || DEFAULT_PROD_API).replace(/\/$/, '');
const BIC_LOCAL_KEY = 'sn_bic_cuulong_12nam_wishes';
const MOM_EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/lamquetran7890@gmail.com';

const SEED_WISHES = [
  {
    id: 'seed-1',
    author: 'Tập thể BIC Cửu Long',
    role: 'Kỷ niệm 12 năm • 01/01',
    text: 'Chúc Công ty Bảo hiểm BIDV Cửu Long tuổi 12 bứt phá ngoạn mục, dẫn đầu thị trường, luôn là điểm tựa an tâm vững chắc của mọi khách hàng!',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'seed-2',
    author: 'Gia đình BIC Cửu Long',
    role: 'Chúc mừng năm mới 01/01',
    text: 'Chúc toàn thể anh chị em CBNV năm mới dồi dào sức khỏe, hạnh phúc viên mãn, KPI vượt mốc và luôn tỏa sáng cùng đại gia đình BIC!',
    createdAt: '2026-01-01T00:01:00.000Z',
  },
];

function readLocal() {
  try {
    const raw = localStorage.getItem(BIC_LOCAL_KEY);
    if (!raw) return SEED_WISHES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_WISHES;
  } catch {
    return SEED_WISHES;
  }
}

function saveLocal(wishes) {
  try {
    localStorage.setItem(BIC_LOCAL_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota errors
  }
}

function mergeWithSeeds(serverWishes) {
  const seen = new Set();
  const result = [];
  for (const item of [...serverWishes, ...SEED_WISHES]) {
    if (!item || !item.id || seen.has(item.id)) continue;
    seen.add(item.id);
    result.push({
      id: item.id,
      author: item.author || 'Thành viên BIC Cửu Long',
      role: item.role || 'BIC Cửu Long',
      text: item.text || '',
      createdAt: item.createdAt || new Date().toISOString(),
    });
  }
  return result;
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

async function sendToEmail(entry) {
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
          'Họ tên': entry.author,
          'Phòng ban / Chức vụ': entry.role || 'BIC Cửu Long',
          'Lời chúc & Điều ước': entry.text,
          'Thời gian': new Date().toLocaleString('vi-VN'),
          _subject: `🏆 Lời chúc & Điều ước 12 năm BIC Cửu Long — ${entry.author}`,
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

export function isRealtimeConfigured() {
  return Boolean(API_BASE);
}

export async function fetchBicWishes() {
  if (!API_BASE) {
    return readLocal();
  }
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/bic/wishes`, {}, 4000);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    const merged = mergeWithSeeds(Array.isArray(data) ? data : []);
    saveLocal(merged);
    return merged;
  } catch {
    return readLocal();
  }
}

// Real-time Server-Sent Events (SSE) subscription so wishes appear instantly on ALL devices
export function subscribeBicWishes(onNewWish) {
  if (!API_BASE || typeof EventSource === 'undefined') {
    return () => {};
  }

  let es = null;
  let closed = false;

  const connect = () => {
    if (closed) return;
    try {
      es = new EventSource(`${API_BASE}/api/bic/wishes/stream`);
      es.onmessage = (event) => {
        try {
          const wish = JSON.parse(event.data);
          if (wish && wish.id) {
            onNewWish(wish);
          }
        } catch {
          // Ignore malformed keepalive frames
        }
      };
      es.onerror = () => {
        if (es) {
          es.close();
          es = null;
        }
        if (!closed) {
          setTimeout(connect, 4000);
        }
      };
    } catch {
      // Ignore EventSource errors
    }
  };

  connect();

  return () => {
    closed = true;
    if (es) {
      es.close();
      es = null;
    }
  };
}

export async function submitBicWish({ author, role, text }) {
  const trimmedText = text.trim();
  const trimmedAuthor = author.trim() || 'Thành viên BIC Cửu Long';
  const trimmedRole = role.trim();

  if (!trimmedText) {
    throw new Error('Vui lòng nhập lời chúc hoặc điều ước trước khi gửi!');
  }

  let savedEntry = {
    id: `bic-${Date.now().toString(36)}`,
    author: trimmedAuthor,
    role: trimmedRole || 'BIC Cửu Long',
    text: trimmedText,
    createdAt: new Date().toISOString(),
  };

  const emailPromise = sendToEmail(savedEntry);

  if (API_BASE) {
    try {
      const res = await fetchWithTimeout(
        `${API_BASE}/api/bic/wishes`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: trimmedText,
            author: trimmedAuthor,
            role: trimmedRole || 'BIC Cửu Long',
          }),
        },
        4500
      );
      if (res.ok) {
        savedEntry = await res.json();
      }
    } catch {
      // Non-blocking fallback
    }
  }

  await emailPromise;

  const updated = mergeWithSeeds([savedEntry, ...readLocal().filter((w) => w.id !== savedEntry.id)]);
  saveLocal(updated);
  return { entry: savedEntry, all: updated };
}
