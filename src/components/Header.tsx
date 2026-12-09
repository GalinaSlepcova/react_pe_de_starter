
import type { User } from "../types";

interface HeaderProps {
  companyName: string;
  user: User | null;
  canManageOrders: boolean;
  onNavigate: (screen: "catalog" | "login" | "orders") => void;
  onLogout: () => void;
}

function Header({
  companyName,
  user,
  canManageOrders,
  onNavigate,
  onLogout,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div
        className="brand"
        onClick={() => onNavigate("catalog")}
      >
        <img src="/logo.png" alt="Логотип компании" />

        <div>
          <div className="brand-title">{companyName}</div>
          <div className="brand-subtitle">
            Система оформления заказов
          </div>
        </div>
      </div>

      <div className="header-actions">
        {canManageOrders && (
          <button
            type="button"
            className="btn"
            onClick={() => onNavigate("orders")}
          >
            Заказы
          </button>
        )}

        {user ? (
          <>
            <div className="user-badge">
              <div className="user-fio">
                {user.full_name}
              </div>

              <div className="user-role">
                {user.role_name}
              </div>
            </div>

            <button
              type="button"
              className="btn"
              onClick={onLogout}
            >
              Выйти
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate("login")}
          >
            Войти
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
