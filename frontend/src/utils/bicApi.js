const DEFAULT_PROD_API = import.meta.env.DEV ? '' : 'https://sinhnhat-qrb4.onrender.com';
const API_BASE = (import.meta.env.VITE_API_BASE_URL || DEFAULT_PROD_API).replace(/\/$/, '');
const BIC_LOCAL_KEY = 'sn_bic_cuulong_41_wishes';
const BIC_OWNER_ID_KEY = 'sn_bic_device_owner_id';
const BIC_MY_IDS_KEY = 'sn_bic_my_wish_ids';
const MOM_EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/lamquetran7890@gmail.com';

export function getOwnerId() {
  try {
    let id = localStorage.getItem(BIC_OWNER_ID_KEY);
    if (!id) {
      id = `owner-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
      localStorage.setItem(BIC_OWNER_ID_KEY, id);
    }
    return id;
  } catch {
    return 'owner-guest';
  }
}

function readMyWishIds() {
  try {
    const raw = localStorage.getItem(BIC_MY_IDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveMyWishIds(ids) {
  try {
    localStorage.setItem(BIC_MY_IDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function isMyWish(wish) {
  if (!wish || !wish.id) return false;
  const myOwnerId = getOwnerId();
  if (wish.ownerId && wish.ownerId === myOwnerId) return true;
  return readMyWishIds().includes(wish.id);
}

function readLocal() {
  try {
    const raw = localStorage.getItem(BIC_LOCAL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocal(wishes) {
  try {
    localStorage.setItem(BIC_LOCAL_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeList(items) {
  const seen = new Set();
  const result = [];
  for (const item of items) {
    if (!item || !item.id || seen.has(item.id)) continue;
    seen.add(item.id);
    result.push({
      id: item.id,
      author: item.author || 'Thành viên BIC Cửu Long',
      role: item.role || 'BIC Cửu Long',
      keyword: item.keyword || 'Gắn kết',
      text: item.text || '',
      futureNote: item.futureNote || '',
      hope2027: item.hope2027 || '',
      joinYear: typeof item.joinYear === 'number' ? item.joinYear : null,
      avatarUrl: item.avatarUrl || '',
      pieceIndex: typeof item.pieceIndex === 'number' ? item.pieceIndex : null,
      ownerId: item.ownerId || null,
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
          'Mảnh ghép số': entry.pieceIndex ? `#${entry.pieceIndex} / 41` : 'Tự động',
          'Họ và tên': entry.author,
          'Phòng công tác': entry.role || 'BIC Cửu Long',
          ...(entry.joinYear ? { 'Năm gia nhập BIC Cửu Long': String(entry.joinYear) } : {}),
          'Một từ dành cho BIC Cửu Long': entry.keyword || 'Gắn kết',
          'Điều ước tuổi mới': entry.text,
          ...(entry.futureNote ? { '⏳ Cam kết cho năm 2027': entry.futureNote } : {}),
          ...(entry.hope2027 ? { '☁️ Điều mong chờ 2027': entry.hope2027 } : {}),
          'Thời gian': new Date().toLocaleString('vi-VN'),
          _subject: `🏆 [Mảnh ghép #${entry.pieceIndex || ''}] Điều ước 12 năm BIC Cửu Long — ${entry.author}`,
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
    const res = await fetchWithTimeout(`${API_BASE}/api/bic/wishes`, {}, 25000);
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    const list = normalizeList(Array.isArray(data) ? data : []);
    saveLocal(list);
    return list;
  } catch {
    return readLocal();
  }
}

export function subscribeBicWishes(onEvent) {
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
          const payload = JSON.parse(event.data);
          if (payload && payload.action) {
            onEvent(payload);
          } else if (payload && payload.id) {
            onEvent({ action: 'create', wish: payload, id: payload.id });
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

export async function submitBicWish({
  author,
  role,
  keyword,
  text,
  futureNote = '',
  hope2027 = '',
  joinYear = null,
  avatarUrl = '',
  pieceIndex,
}) {
  const trimmedText = text.trim();
  const trimmedAuthor = author.trim() || 'Thành viên BIC Cửu Long';
  const trimmedRole = role.trim() || 'BIC Cửu Long';
  const trimmedKeyword = keyword.trim() || 'Gắn kết';
  const trimmedFuture = (futureNote || '').trim();
  const trimmedHope = (hope2027 || '').trim();
  const parsedYear = joinYear ? Number(joinYear) : null;
  const validYear = parsedYear && parsedYear >= 2015 && parsedYear <= 2027 ? parsedYear : null;
  const cleanAvatar = (avatarUrl || '').trim();
  const ownerId = getOwnerId();

  if (!trimmedText) {
    throw new Error('Vui lòng nhập điều ước hoặc lời chúc trước khi gửi!');
  }

  let savedEntry = {
    id: `bic-${Date.now().toString(36)}`,
    author: trimmedAuthor,
    role: trimmedRole,
    keyword: trimmedKeyword,
    text: trimmedText,
    futureNote: trimmedFuture,
    hope2027: trimmedHope,
    joinYear: validYear,
    avatarUrl: cleanAvatar,
    pieceIndex: typeof pieceIndex === 'number' ? pieceIndex : null,
    ownerId,
    createdAt: new Date().toISOString(),
  };

  if (API_BASE) {
    let res;
    try {
      res = await fetchWithTimeout(
        `${API_BASE}/api/bic/wishes`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: trimmedText,
            author: trimmedAuthor,
            role: trimmedRole,
            keyword: trimmedKeyword,
            futureNote: trimmedFuture || null,
            hope2027: trimmedHope || null,
            joinYear: validYear,
            avatarUrl: cleanAvatar || null,
            pieceIndex: savedEntry.pieceIndex,
            ownerId,
          }),
        },
        25000
      );
    } catch {
      res = null;
    }

    if (res) {
      if (res.status === 409) {
        const errBody = await res.json().catch(() => ({}));
        const conflictErr = new Error(
          errBody.error || 'Mảnh ghép này vừa có người chọn trước rồi! Vui lòng chọn mảnh khác.'
        );
        conflictErr.code = errBody.code || 'PIECE_TAKEN';
        throw conflictErr;
      }
      if (res.ok) {
        savedEntry = await res.json();
      }
    }
  }

  await sendToEmail(savedEntry);

  const myIds = readMyWishIds();
  if (!myIds.includes(savedEntry.id)) {
    saveMyWishIds([savedEntry.id, ...myIds]);
  }

  const updated = normalizeList([savedEntry, ...readLocal().filter((w) => w.id !== savedEntry.id)]);
  saveLocal(updated);
  return { entry: savedEntry, all: updated };
}

export async function updateBicWish(
  id,
  { author, role, keyword, text, futureNote = '', hope2027 = '', joinYear = null, avatarUrl = '' }
) {
  const trimmedText = text.trim();
  const trimmedAuthor = author.trim() || 'Thành viên BIC Cửu Long';
  const trimmedRole = role.trim() || 'BIC Cửu Long';
  const trimmedKeyword = keyword.trim() || 'Gắn kết';
  const trimmedFuture = (futureNote || '').trim();
  const trimmedHope = (hope2027 || '').trim();
  const parsedYear = joinYear ? Number(joinYear) : null;
  const validYear = parsedYear && parsedYear >= 2015 && parsedYear <= 2027 ? parsedYear : null;
  const cleanAvatar = (avatarUrl || '').trim();
  const ownerId = getOwnerId();

  if (!trimmedText) {
    throw new Error('Vui lòng nhập nội dung điều ước trước khi lưu!');
  }

  let updatedEntry = null;

  if (API_BASE) {
    const res = await fetchWithTimeout(
      `${API_BASE}/api/bic/wishes/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmedText,
          author: trimmedAuthor,
          role: trimmedRole,
          keyword: trimmedKeyword,
          futureNote: trimmedFuture,
          hope2027: trimmedHope,
          joinYear: validYear,
          avatarUrl: cleanAvatar,
          ownerId,
        }),
      },
      4500
    );

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || 'Không thể cập nhật điều ước!');
    }
    updatedEntry = await res.json();
  }

  const current = readLocal();
  const next = current.map((w) =>
    w.id === id
      ? updatedEntry || {
          ...w,
          author: trimmedAuthor,
          role: trimmedRole,
          keyword: trimmedKeyword,
          text: trimmedText,
          futureNote: trimmedFuture,
          hope2027: trimmedHope,
          joinYear: validYear,
          avatarUrl: cleanAvatar,
        }
      : w
  );
  saveLocal(next);
  return { entry: updatedEntry || next.find((w) => w.id === id), all: next };
}

export async function deleteBicWish(id) {
  const ownerId = getOwnerId();

  if (API_BASE) {
    const res = await fetchWithTimeout(
      `${API_BASE}/api/bic/wishes/${encodeURIComponent(id)}?ownerId=${encodeURIComponent(ownerId)}`,
      { method: 'DELETE' },
      4500
    );

    if (!res.ok && res.status !== 404) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.error || 'Không thể xóa điều ước!');
    }
  }

  saveMyWishIds(readMyWishIds().filter((x) => x !== id));
  const next = readLocal().filter((w) => w.id !== id);
  saveLocal(next);
  return { all: next };
}
