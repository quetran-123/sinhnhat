const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const BIC_LOCAL_KEY = 'sn_bic_cuulong_12nam_wishes';
const MOM_EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/lamquetran7890@gmail.com';

const SEED_WISHES = [
  {
    id: 'seed-1',
    type: 'collective',
    author: 'Tập thể BIC Cửu Long',
    role: 'Kỷ niệm 12 năm • 01/01',
    text: 'Chúc Công ty Bảo hiểm BIDV Cửu Long tuổi 12 bứt phá ngoạn mục, dẫn đầu thị trường, luôn là điểm tựa an tâm vững chắc của mọi khách hàng!',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'seed-2',
    type: 'personal',
    author: 'Ban Tổ Chức 01/01',
    role: 'BIC Cửu Long',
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
    const typeLabel =
      entry.type === 'personal' ? 'Điều ước cá nhân năm mới' : 'Lời chúc tập thể BIC Cửu Long';
    const res = await fetchWithTimeout(
      MOM_EMAIL_ENDPOINT,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          'Loại': typeLabel,
          'Họ tên': entry.author,
          'Phòng ban / Chức vụ': entry.role || 'BIC Cửu Long',
          'Nội dung': entry.text,
          'Thời gian': new Date().toLocaleString('vi-VN'),
          _subject: `🏆 [${typeLabel}] Kỷ niệm 12 năm BIC Cửu Long — ${entry.author}`,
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

export async function fetchBicWishes() {
  if (!API_BASE) {
    return readLocal();
  }
  try {
    const res = await fetchWithTimeout(`${API_BASE}/api/bic/wishes`, {}, 2500);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    const merged = [...data, ...SEED_WISHES];
    saveLocal(merged);
    return merged;
  } catch {
    return readLocal();
  }
}

export async function submitBicWish({ type, author, role, text }) {
  const trimmedText = text.trim();
  const trimmedAuthor = author.trim() || 'Thành viên BIC Cửu Long';
  const trimmedRole = role.trim();

  if (!trimmedText) {
    throw new Error('Vui lòng nhập lời chúc hoặc điều ước trước khi gửi!');
  }

  const newEntry = {
    id: `bic-${Date.now().toString(36)}`,
    type: type === 'personal' ? 'personal' : 'collective',
    author: trimmedAuthor,
    role: trimmedRole || 'BIC Cửu Long',
    text: trimmedText,
    createdAt: new Date().toISOString(),
  };

  const emailPromise = sendToEmail(newEntry);

  if (API_BASE) {
    try {
      await fetchWithTimeout(
        `${API_BASE}/api/bic/wishes`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: `[${newEntry.type === 'personal' ? 'Điều ước cá nhân' : 'Lời chúc tập thể'}] ${trimmedText}`,
            author: trimmedRole ? `${trimmedAuthor} (${trimmedRole})` : trimmedAuthor,
          }),
        },
        3000
      );
    } catch {
      // Non-blocking fallback
    }
  }

  await emailPromise;

  const updated = [newEntry, ...readLocal().filter((w) => w.id !== newEntry.id)];
  saveLocal(updated);
  return { entry: newEntry, all: updated };
}
