import { useEffect, useState } from "react";
import rawMockData from "./data/mockData.json";
import CatalogPage from "./components/CatalogPage";
import ProductDetailPage from "./components/ProductDetailPage";


const ACTIVE_VARIANT = "variantA";
const STORAGE_KEY = `pr_de_state_${ACTIVE_VARIANT}`;

const initialDataset = rawMockData[ACTIVE_VARIANT];
const COMPANY_NAME = initialDataset.companyName;

const PAGE_TITLES = {
  catalog: `${COMPANY_NAME} — ${initialDataset.catalogTitle}`,
  detail: `${COMPANY_NAME} — Карточка товара`,
  login: `${COMPANY_NAME} — Авторизация`,
  orders: `${COMPANY_NAME} — Управление заказами`,
};

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
   
  }

  return {
    products: initialDataset.products,
    orders: initialDataset.orders,
  };
}

export default function App() {
  const [initialState] = useState(loadInitialState);


  const [products, setProducts] = useState(initialState.products);
  const [orders, setOrders] = useState(initialState.orders);
  const users = initialDataset.users;
  const categories = initialDataset.categories;


  const [user, setUser] = useState(null);
  const [loginInput, setLoginInput] = useState("");

  
  const [screen, setScreen] = useState("catalog");
  const [prevScreen, setPrevScreen] = useState("catalog");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const selectedProduct =
  products.find((product) => product.id === selectedProductId) ?? null;

  
  const [draftItems, setDraftItems] = useState([]);
  const [targetClient, setTargetClient] = useState(null);


  const [notice, setNotice] = useState(null);


  useEffect(() => {
    document.title = PAGE_TITLES[screen] || COMPANY_NAME;
  }, [screen]);


  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ products, orders })
    );
  }, [products, orders]);

  
  const navigateTo = (nextScreen) => {
    setPrevScreen(screen);
    setScreen(nextScreen);
  };

  const handleBack = () => {
    if (prevScreen && prevScreen !== screen) {
      setScreen(prevScreen);
    } else {
      setScreen("catalog");
    }
  };


  const handleLogin = (event) => {
    event.preventDefault();
    const cleanedLogin = loginInput.trim();
    const foundUser = users.find((item) => item.login === cleanedLogin);

    if (!foundUser) {
      setNotice({
        type: "error",
        title: "Ошибка авторизации",
        message: "Пользователь с таким логином не найден.",
      });
      return;
    }

    setUser(foundUser);
    setTargetClient(foundUser);
    setLoginInput("");
    setScreen("catalog");
    setNotice({
      type: "info",
      title: "Вход выполнен",
      message: `Добро пожаловать, ${foundUser.full_name} (${foundUser.role_name}).`,
    });
  };

  const handleLogout = () => {
    setUser(null);
    setTargetClient(null);
    setDraftItems([]);
    setScreen("catalog");
  };
  
  const handleAddToOrder = (product, variantId, quantity) => {
    const variant = product.variants.find(
      (item) => item.id === variantId
    );
    if (!variant || quantity < 1 || quantity > variant.quantity) {
      setNotice({
        type: "error",
        title: "Ошибка",
        message: "Недостаточно товара на складе.",
      });
      return;
    }
    
    const newItem = {
    variant_id: variant.id,
    product_id: product.id,
    product_name: product.name,
    manufacturer_name: product.manufacturer_name,
    size: variant.size,
    quantity: quantity,
    unit_price: product.base_price,
  };
  
  setDraftItems((prev) => [...prev, newItem]);

  setNotice({
    type: "info",
    title: "Товар добавлен",
    message: `${product.name} (${variant.size}) добавлен в заказ.`,
    
  });

};


  const handleConfirmOrder = () => {
    const orderOwner = targetClient || user;
    if (!orderOwner || draftItems.length === 0) {
      return;
    }

    const nextOrderId =
      orders.length > 0
        ? Math.max(...orders.map((order) => order.id)) + 1
        : 1;

    const newOrder = {
      id: nextOrderId,
      user_id: orderOwner.id,
      client_full_name: orderOwner.full_name,
      order_date: new Date().toISOString().slice(0, 10),
      items: draftItems.map((item, index) => ({
        id: Date.now() + index,
        variant_id: item.variant_id,
        product_id: item.product_id,
        product_name: item.product_name,
        manufacturer_name: item.manufacturer_name,
        size: item.size,
        quantity: item.quantity,
        unit_price: item.unit_price,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setDraftItems([]);
    setTargetClient(user);
    setScreen("catalog");
    setNotice({
      type: "info",
      title: "Заказ оформлен",
      message: `Заказ №${newOrder.id} успешно сохранён.`,
    });
  };

  const canManageOrders =
    user !== null &&
    (user.role_code === "manager" || user.role_code === "admin");

  return (
    <div>
      <header className="app-header">
        <div
          className="brand"
          onClick={() => navigateTo("catalog")}
        >
          <img
            src="src/assets/hero.png"
            alt="Логотип"
          />
          <div>
            <div className="brand-title">{COMPANY_NAME}</div>
            <div className="brand-subtitle">Система оформления заказов</div>
          </div>
        </div>

        <div className="header-actions">
          {canManageOrders && (
            <button
              type="button"
              className="btn"
              onClick={() => navigateTo("orders")}
            >
              Заказы
            </button>
          )}

          {user ? (
            <>
              <div className="user-badge">
                <div className="user-fio">{user.full_name}</div>
                <div className="user-role">{user.role_name}</div>
              </div>
              <button
                type="button"
                className="btn"
                onClick={handleLogout}
              >
                Выйти
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigateTo("login")}
            >
              Войти
            </button>
          )}
        </div>
      </header>

      <main className="container">
        {notice && (
          <div className={`notice notice-${notice.type}`}>
            <div className="notice-body">
              <strong>{notice.title}: </strong>
              <span>{notice.message}</span>
            </div>
            <button
              type="button"
              className="btn"
              onClick={() => setNotice(null)}
            >
              Закрыть
            </button>
          </div>
        )}

        {screen === "login" && (
          <div className="panel login-box">
            <div className="page-bar">
              <h1>Авторизация</h1>
              <button
                type="button"
                className="btn"
                onClick={handleBack}
              >
                ← Назад
              </button>
            </div>
            <form onSubmit={handleLogin}>
              <label htmlFor="login-input">
                <strong>Логин пользователя:</strong>
              </label>
              <input
                id="login-input"
                className="input"
                value={loginInput}
                onChange={(event) => setLoginInput(event.target.value)}
                placeholder="Например: client1, manager1, admin1"
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%", marginTop: 12 }}
              >
                Войти
              </button>
            </form>
          </div>
        )}

        {screen === "catalog" && (
          <div>
            <div className="page-bar">
              <h1>{initialDataset.catalogTitle}</h1>
            </div>
            
            <CatalogPage
              products={products}
              categories={categories}
              onProductClick={(productId) => {
                setSelectedProductId(productId);
                navigateTo("detail");
              }}
            />
            </div>
          )}


        {screen === "detail" && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => navigateTo("catalog")}
            onAddToOrder={handleAddToOrder}
          />
          )}

  
        {screen === "orders" && canManageOrders && (
          <div className="panel">
            <div className="page-bar">
              <h1>Управление заказами ({user.role_name})</h1>
              <button
                type="button"
                className="btn"
                onClick={handleBack}
              >
                ← Назад
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
