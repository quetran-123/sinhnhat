import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Send, Server, HardDrive, Heart } from 'lucide-react';
import { fetchWishes, submitWish } from '../utils/api';
import { playSuccessChime } from '../utils/birthdayAudio';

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

export default function WishBox() {
  const [wishes, setWishes] = useState([]);
  const [wishText, setWishText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [apiOnline, setApiOnline] = useState(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    fetchWishes().then(({ wishes: loaded, apiOnline: online }) => {
      if (!active) return;
      setWishes(loaded);
      setApiOnline(online);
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
      const { wish, apiOnline: online } = await submitWish(wishText);
      setApiOnline(online);
      setWishes((prev) => [wish, ...prev.filter((w) => w.id !== wish.id)]);
      setWishText('');
      setFeedback('Đã gửi điều ước tuổi 25 thành công! Vũ trụ và Gỏi đã ghi nhận ✨');
      playSuccessChime();
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.75 },
      });
    } catch (err) {
      setFeedback(err.message || 'Có lỗi nhỏ xảy ra, anh thử gửi lại nha!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="wish-section">
      <div className="section-heading-row">
        <div>
          <h3 className="section-title">
            <Sparkles size={20} />
            <span>Ô Điều Ước Tuổi 25</span>
          </h3>
          <p className="section-subtitle">
            Anh Diệp hãy gửi một điều ước cho tuổi 25 vào hệ thống nha — biết đâu thành sự thật ngay hôm nay!
          </p>
        </div>

        {apiOnline !== null && (
          <div className={`api-status-pill ${apiOnline ? 'online' : 'local'}`}>
            {apiOnline ? <Server size={13} /> : <HardDrive size={13} />}
            <span>{apiOnline ? 'C# API Connected' : 'Local Save Ready'}</span>
          </div>
        )}
      </div>

      <form className="wish-form" onSubmit={handleSubmit}>
        <textarea
          className="wish-textarea"
          rows={3}
          maxLength={500}
          placeholder="Ví dụ: Tuổi 25 code không bao giờ gặp bug production, sức khỏe dồi dào, đi du lịch thật nhiều..."
          value={wishText}
          onChange={(e) => setWishText(e.target.value)}
        />
        <div className="wish-form-footer">
          <span className="char-count">{wishText.length}/500 ký tự</span>
          <button
            type="submit"
            className="btn-wish-submit"
            disabled={submitting || !wishText.trim()}
          >
            <Send size={16} />
            <span>{submitting ? 'Đang gửi...' : 'Gửi điều ước ✨'}</span>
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
            Lời chúc đã được gửi đến ông tiên, nó sẽ được thực hiện nhanh hoiiiiii ✨
          </div>
          {wishes.map((item) => (
            <div key={item.id} className="wish-item">
              <div className="wish-item-icon">
                <Heart size={15} />
              </div>
              <div className="wish-item-content">
                <p className="wish-item-text">{item.text}</p>
                <div className="wish-item-meta">
                  <span>{item.author || 'Trần Ngọc Diệp'}</span>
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
