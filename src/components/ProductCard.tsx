
import type { Product } from "../types";
import {
  getTotalStock,
  getStockLabel,
  isLowStock,
} from "../utils/catalogLogic";


interface ProductCardProps {
  product: Product;
  finalPrice: number;
  hasDiscount: boolean;
  onClick: (productId: number) => void;
}

function ProductCard({
  product,
  finalPrice,
  hasDiscount,
  onClick,
}: ProductCardProps) {

  const totalStock = getTotalStock(product);

  const lowStock = isLowStock(product);

  const stockLabel = getStockLabel(product);

  return (
    <article
      className={`product-card ${lowStock ? "low-stock" : ""}`}
      onClick={() => onClick(product.id)}
    >

      <img
        className="product-thumb"
        src={product.image || "/picture.png"}
        alt={product.name}
      />

      <div>
        <h3 className="product-title">
          {product.name}
        </h3>

        <div className="product-meta">
          <span>
            Категория: {product.category_name}
          </span>

          <span>
            Производитель: {product.manufacturer_name}
          </span>

          <span>
            Остаток: {totalStock} шт. — {stockLabel}
          </span>
        </div>
      </div>

      <div className="product-price-col">
        {hasDiscount && (
          <>
            <span className="price-old">
              {product.base_price.toLocaleString("ru-RU")} ₽
            </span>

            <span className="discount-badge">
              Скидка 25%
            </span>
          </>
        )}

        <span className="price-current">
          {finalPrice.toLocaleString("ru-RU")} ₽
        </span>
      </div>
    </article>
  );
}

export default ProductCard;
