import { useState } from 'react';
import { Sparkles, X, ChevronLeft } from 'lucide-react';

const LETTERS = [
  {
    id: 'start',
    title: 'Ngày đầu',
    theme: 'gold',
    seal: '✦',
    heading: 'Ngày đầu khởi tạo — 01.01.2015',
    body: [
      '12 năm trước, từ những bước chân tiên phong đầu tiên trên vùng đất Chín Rồng, tập thể BIC Cửu Long đã cùng nhau đặt những viên gạch nền móng bằng tất cả nhiệt huyết, bản lĩnh và niềm tin.',
      'Mỗi khó khăn thuở ban đầu đều trở thành kỷ niệm tự hào, hun đúc nên tinh thần đoàn kết và khát vọng vươn xa không ngừng của đại gia đình BIC Cửu Long hôm nay.',
    ],
  },
  {
    id: 'team',
    title: 'Đồng đội',
    theme: 'coral',
    seal: '♥',
    heading: 'Những mảnh ghép — Một đại gia đình',
    body: [
      'Không có hành trình rực rỡ nào đi một mình. Chính từng con người, từng trái tim tận tâm và chuyên nghiệp tại BIC Cửu Long đã cùng nhau ghép nên bức tranh 12 năm trọn vẹn và đầy kiêu hãnh.',
      'Cảm ơn từng đồng đội đã luôn sát cánh, sẻ chia, hỗ trợ nhau vượt qua mọi thử thách để mang lại sự an tâm trọn vẹn nhất cho khách hàng.',
    ],
  },
  {
    id: 'newage',
    title: 'Tuổi mới',
    theme: 'mint',
    seal: '☀',
    heading: 'Tuổi 12 rực rỡ — 01.01.2027',
    body: [
      'Chào đón tuổi 12 và năm mới 2027! Chúc Công ty Bảo hiểm BIDV Cửu Long tiếp tục bứt phá mạnh mẽ, dẫn đầu chất lượng dịch vụ, gặt hái thật nhiều thắng lợi mới.',
      'Chúc mỗi thành viên BIC Cửu Long sức khỏe dồi dào, gia đình hạnh phúc, công việc hanh thông và cùng nhau viết tiếp những trang hành trình thật tự hào!',
    ],
  },
];

export default function SurpriseEnvelopesModal({ pieceIndex, onClose, onOpenWishForm }) {
  const [openedLetter, setOpenedLetter] = useState(null);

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

        {!openedLetter ? (
          <>
            <div className="env-stars-row" aria-hidden="true">
              <span>✧</span>
              <span className="mid">✦</span>
              <span>✧</span>
            </div>

            <h3 className="env-modal-title">Một lá thư dành cho bạn</h3>
            <p className="env-modal-sub">Chạm vào phong bì để mở thư</p>

            <div className="env-cards-row">
              {LETTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`env-item env-theme-${item.theme}`}
                  onClick={() => setOpenedLetter(item)}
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

            <div className="env-modal-footer">
              <button
                type="button"
                className="env-send-wish-btn"
                onClick={onOpenWishForm}
              >
                <Sparkles size={16} />
                <span>
                  {pieceIndex
                    ? `Gửi điều ước thắp sáng mảnh ghép #${pieceIndex}`
                    : 'Gửi điều ước tuổi mới'}
                </span>
              </button>
            </div>
          </>
        ) : (
          <div className="opened-letter-view">
            <div className="env-stars-row" aria-hidden="true">
              <span>✧</span>
              <span className="mid">{openedLetter.seal}</span>
              <span>✧</span>
            </div>
            <h3 className="env-modal-title">{openedLetter.heading}</h3>
            <div className="opened-letter-body">
              {openedLetter.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="opened-letter-actions">
              <button
                type="button"
                className="bic-btn-ghost-dark"
                onClick={() => setOpenedLetter(null)}
              >
                <ChevronLeft size={16} />
                <span>Chọn phong bì khác</span>
              </button>
              <button type="button" className="env-send-wish-btn" onClick={onOpenWishForm}>
                <Sparkles size={16} />
                <span>Gửi điều ước tuổi mới</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
