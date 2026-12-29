import { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { pickRandomUniqueLetter } from '../../utils/bicEnvelopeLetters';
import { STAFF_BY_DEPARTMENT } from '../../utils/bicStaffData';

const ENVELOPES = [
  {
    id: 'start',
    title: 'Ngày đầu',
    theme: 'gold',
    seal: '✦',
    subtitle: 'Ký ức khởi tạo • 01.01.2015',
  },
  {
    id: 'team',
    title: 'Đồng đội',
    theme: 'coral',
    seal: '♥',
    subtitle: 'Những mảnh ghép — Một đại gia đình',
  },
  {
    id: 'newage',
    title: 'Tuổi mới',
    theme: 'mint',
    seal: '☀',
    subtitle: 'Tuổi 12 rực rỡ • 01.01.2027',
  },
];

export default function SurpriseEnvelopesModal({ onClose, litStaffNames, onSelectStaff }) {
  const [opened, setOpened] = useState(null); // { envIdx, env, letter }
  const [visitedIndices, setVisitedIndices] = useState([]);

  const handleOpenEnvelope = (idx) => {
    const env = ENVELOPES[idx];
    const letter = pickRandomUniqueLetter(env.id);
    setOpened({ envIdx: idx, env, letter });
    setVisitedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  const remainingIndices = ENVELOPES.map((_, i) => i).filter(
    (i) => !visitedIndices.includes(i)
  );
  const hasNext = remainingIndices.length > 0;

  const handleNextEnvelope = () => {
    if (!hasNext) return;
    handleOpenEnvelope(remainingIndices[0]);
  };

  return (
    <div className="bic-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="envelope-modal-box" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="envelope-modal-close"
          onClick={onClose}
          aria-label="Đóng"
        >
          <X size={18} />
        </button>

        {!opened ? (
          <>
            <div className="env-stars-row" aria-hidden="true">
              <span>✧</span>
              <span className="mid">✦</span>
              <span>✧</span>
            </div>

            <h3 className="env-modal-title">Một lá thư dành cho bạn</h3>
            <p className="env-modal-sub">Chạm vào phong bì để mở thư</p>

            <div className="env-cards-row" style={{ marginBottom: 8 }}>
              {ENVELOPES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`env-item env-theme-${item.theme}`}
                  onClick={() => handleOpenEnvelope(idx)}
                >
                  <div className="env-graphic">
                    <div className="env-paper" />
                    <div className="env-flap" />
                    <div className="env-front-v" />
                    <div className="env-seal">{item.seal}</div>
                  </div>
                  <span className="env-label">{item.title}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="opened-letter-view">
            <div className="piece-num-badge">
              <span>{opened.env.seal}</span>
              <span>{opened.env.title.toUpperCase()}</span>
              <span>{opened.env.seal}</span>
            </div>
            <h3 className="env-modal-title">{opened.env.subtitle}</h3>
            <div className="opened-letter-body">
              <p className="piece-msg-text">“{opened.letter.text}”</p>
            </div>
            <div className="opened-letter-actions">
              {hasNext ? (
                <button type="button" className="env-send-wish-btn" onClick={handleNextEnvelope}>
                  <span>Phong bì tiếp theo</span>
                  <ChevronRight size={17} />
                </button>
              ) : (
                <div className="mosaic-staff-finder" style={{ marginTop: 4 }}>
                  <select
                    className="mosaic-staff-select"
                    value=""
                    onChange={(e) => {
                      if (e.target.value && onSelectStaff) {
                        onSelectStaff(e.target.value);
                      }
                    }}
                    aria-label="Chọn tên cán bộ để thắp sáng mảnh ghép của bạn"
                  >
                    <option value="">✨ Chọn tên bạn để thắp sáng mảnh ghép...</option>
                    {STAFF_BY_DEPARTMENT.map((group) => (
                      <optgroup key={group.department} label={`── ${group.department} ──`}>
                        {group.members.map((staff) => {
                          const lit = litStaffNames?.has(staff.name);
                          return (
                            <option
                              key={staff.name}
                              value={staff.name}
                              disabled={lit}
                            >
                              {staff.name}
                              {lit ? ' ✓ Đã thắp sáng' : ''}
                            </option>
                          );
                        })}
                      </optgroup>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
