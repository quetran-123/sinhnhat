import { useState } from 'react';
import { AlertTriangle, Wrench, Terminal, XCircle } from 'lucide-react';

const IGNORE_MESSAGES = [
  'Không bỏ qua được đâu anh Diệp ơi, sinh nhật tuổi 25 mà! 😄',
  'Warning: Không bấm Fix Bug là không được thổi nến bánh kem đâu nha 🎂',
  'System Notice: Lỗi này do Gỏi cố tình cài vào đó, bấm Fix Bug đi anh! 💌',
  'Retry failed! Chỉ có nút màu xanh mới mở khóa được quà thôi anh IT ơi ✨',
];

export default function ErrorScreen({ onFixBug }) {
  const [ignoreCount, setIgnoreCount] = useState(0);
  const [isShaking, setIsShaking] = useState(false);

  const handleIgnore = () => {
    setIgnoreCount((c) => c + 1);
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 450);
  };

  const ignoreMessage =
    ignoreCount > 0 ? IGNORE_MESSAGES[(ignoreCount - 1) % IGNORE_MESSAGES.length] : null;

  return (
    <div className="stage error-stage">
      <div className="code-grid-bg" aria-hidden="true" />

      <div className={`exception-window ${isShaking ? 'shake' : ''}`}>
        <div className="window-titlebar">
          <div className="window-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="window-title">
            <Terminal size={14} />
            <span>Visual Studio Runtime — BirthdayException.cs</span>
          </div>
          <span className="window-badge">C# .NET 8</span>
        </div>

        <div className="window-body">
          <div className="alert-header">
            <div className="alert-icon-wrap">
              <AlertTriangle size={28} />
            </div>
            <div>
              <div className="exception-type">System.BirthdayException</div>
              <h1 className="exception-headline">
                Phát hiện một anh IT quá xịn vừa chạm mốc tuổi 25!
              </h1>
            </div>
          </div>

          <div className="stacktrace-box">
            <div className="code-line">
              <span className="code-kw">Unhandled exception</span>:{' '}
              <span className="code-type">System.BirthdayException</span>
            </div>
            <div className="code-line indent">
              at <span className="code-fn">Developer.TranNgocDiep.UpgradeTo</span>(
              <span className="code-str">Version v25_0</span>) in{' '}
              <span className="code-file">Life.cs:line 25</span>
            </div>
            <div className="code-line indent">
              <span className="code-comment">
                // Message: Quá tải sự đẹp trai, tài giỏi và dễ thương (OverflowException)
              </span>
            </div>
            <div className="code-line indent">
              <span className="code-comment">
                // Patch available from: Gỏi 💌 (kèm bánh kem & nhạc sinh nhật)
              </span>
            </div>
          </div>

          {ignoreMessage && (
            <div className="ignore-toast" role="status">
              <XCircle size={16} />
              <span>{ignoreMessage}</span>
            </div>
          )}

          <div className="exception-actions">
            <button type="button" className="btn-fix" onClick={onFixBug}>
              <Wrench size={18} />
              <span>Fix Bug &amp; Cập nhật v25.0</span>
            </button>
            <button type="button" className="btn-ignore" onClick={handleIgnore}>
              Bỏ qua (Ignore)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
