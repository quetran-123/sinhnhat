import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Send, Star } from 'lucide-react';
import { fetchMessiWishes, submitMessiWish } from '../../utils/messiApi';
import { playSuccessChime } from '../../utils/birthdayAudio';

function formatTime(isoString) {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return '';
  }
}

export default function MessiWishBox() {
  const [wishes, setWishes] = useState([]);
  const [wishText, setWishText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    fetchMessiWishes().then(({ wishes: loaded }) => {
      if (active) setWishes(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!wishText.trim() || submitting) return;

    setSubmitting(true);
    setFeedback('');
    try {
      const { wish } = await submitMessiWish(wishText);
      setWishes((prev) => [wish, ...prev.filter((w) => w.id !== wish.id)]);
      setWishText('');
      setFeedback('Điều ước của bé Messi đã bay lên Sao Băng & Ông Già Noel rồi nè! 🌠🎄');
      playSuccessChime();
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.75 },
        colors: ['#ef4444', '#facc15', '#38bdf8', '#22c55e'],
      });
    } catch (err) {
      setFeedback(err.message || 'Có lỗi nhỏ, thử gửi lại nha!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="messi-card-panel">
      <div className="section-heading-row">
        <div>
          <h3 className="section-title">
            <Sparkles size={20} />
            <span>Ô Điều Ước Tuổi 5 Của Bé Messi 🌠</span>
          </h3>
          <p className="section-subtitle">
            Messi ước bộ LEGO nào hay chuyến du hành vũ trụ nào? Gửi lên Sao Băng nha!
          </p>
        </div>
      </div>

      <form className="wish-form" onSubmit={handleSubmit}>
        <textarea
          className="wish-textarea"
          rows={3}
          maxLength={500}
          placeholder="Ví dụ: Con ước có bộ LEGO tàu vũ trụ khổng lồ và mô hình Hệ Mặt Trời..."
          value={wishText}
          onChange={(e) => setWishText(e.target.value)}
        />
        <div className="wish-form-footer">
          <span className="char-count">{wishText.length}/500 ký tự</span>
          <button
            type="submit"
            className="btn-lego-wish"
            disabled={submitting || !wishText.trim()}
          >
            <Send size={16} />
            <span>{submitting ? 'Đang gửi...' : 'Gửi lên Sao Băng 🚀'}</span>
          </button>
        </div>
      </form>

      {feedback && (
        <div className="wish-feedback" role="status">
          {feedback}
        </div>
      )}

      {wishes.length > 0 && (
        <div className="wish-list">
          <div className="wish-list-title">
            Lời ước của bé Messi đã được gửi đến ông tiên &amp; Sao Băng, sẽ thành hiện thực nhanh
            hoiiiiii ✨🌠
          </div>
          {wishes.map((item) => (
            <div key={item.id} className="wish-item">
              <div className="wish-item-icon messi-wish-icon">
                <Star size={15} />
              </div>
              <div className="wish-item-content">
                <p className="wish-item-text">{item.text}</p>
                <div className="wish-item-meta">
                  <span>{item.author || 'Bé Messi (5 tuổi)'}</span>
                  {item.createdAt && <span>• {formatTime(item.createdAt)}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
