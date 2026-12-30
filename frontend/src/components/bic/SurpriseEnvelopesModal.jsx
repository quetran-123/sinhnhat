import { useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { STAFF_BY_DEPARTMENT } from '../../utils/bicStaffData';

const ENVELOPES = [
  {
    id: 'start',
    title: 'Ngày đầu tiên',
    theme: 'gold',
    seal: '✦',
    subtitle: 'Ngày đầu tiên',
    text: 'Ngày đầu đến BIC Cửu Long, mỗi chúng ta đều mang theo những kỳ vọng và cả những bỡ ngỡ. Qua thời gian, chúng ta đã tích lũy thêm kinh nghiệm, có thêm những người đồng nghiệp và trưởng thành hơn từ chính những khó khăn trong công việc.',
  },
  {
    id: 'team',
    title: 'Những người đồng đội',
    theme: 'coral',
    seal: '♥',
    subtitle: 'Những người đồng đội',
    text: 'Có những ngày áp lực, có những lúc bất đồng, nhưng cũng có rất nhiều tiếng cười và kỷ niệm đẹp. Chúng ta không cần giống nhau, chỉ cần biết tôn trọng, hỗ trợ và cùng nhau hướng về mục tiêu chung.',
  },
  {
    id: 'newage',
    title: 'Chào tuổi mới',
    theme: 'mint',
    seal: '☀',
    subtitle: 'Chào tuổi mới',
    text: 'Mong năm 2027, mỗi người đều có thêm niềm vui trong công việc, thu nhập tốt hơn, sức khỏe tốt hơn và nhiều cơ hội phát triển hơn. Cùng nhau làm việc hiệu quả, sống tích cực và tạo thêm thật nhiều kỷ niệm đẹp.',
  },
];

export default function SurpriseEnvelopesModal({ onClose, litStaffNames, onSelectStaff }) {
  const [opened, setOpened] = useState(null); // { envIdx, env, letter }
  const [visitedIndices, setVisitedIndices] = useState([]);

  const handleOpenEnvelope = (idx) => {
    const env = ENVELOPES[idx];
    setOpened({ envIdx: idx, env, letter: { text: env.text } });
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
