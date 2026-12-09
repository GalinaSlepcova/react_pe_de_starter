
import type { Notice } from "../types";

interface NotificationProps {
  notice: Notice | null;
  onClose: () => void;
}

function Notification({
  notice,
  onClose,
}: NotificationProps) {
  if (!notice) {
    return null;
  }

  const icons = {
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };

  return (
    <div className={`notice notice-${notice.type}`}>
      <div className="notice-body">
        <span className="notice-icon">
          {icons[notice.type]}
        </span>

        <div>
          <strong>{notice.title}: </strong>
          <span>{notice.message}</span>
        </div>
      </div>

      <button
        type="button"
        className="btn"
        onClick={onClose}
      >
        Закрыть
      </button>
    </div>
  );
}

export default Notification;
