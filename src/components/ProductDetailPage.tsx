import { useState } from "react";
import type { Product } from "../types";

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
}

function ProductDetailPage({
  product,
  onBack,
}: ProductDetailPageProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );

  const selectedVariant = product.variants.find(
    (variant) => variant.id === Number(selectedVariantId)
  );

  return (
    <section className="product-detail">
      <button type="button" className="btn" onClick={onBack}>
        ← Назад в каталог
      </button>

      <div className="product-detail-content">
        <img
          src={product.image || "/picture.png"}
          alt={product.name}
          className="product-detail-image"
        />

        <div>
          <h1>{product.name}</h1>

          <p>Категория: {product.category_name}</p>
          <p>Производитель: {product.manufacturer_name}</p>
          <p>Состав: {product.composition}</p>
          <p>{product.description}</p>

          <h2>
            {product.base_price.toLocaleString("ru-RU")} ₽
          </h2>

          <label htmlFor="product-size">Выберите размер:</label>

          <select
            id="product-size"
            value={selectedVariantId}
            onChange={(event) =>
              setSelectedVariantId(Number(event.target.value))
            }
          >
            {product.variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.size} — в наличии: {variant.quantity} шт.
              </option>
            ))}
          </select>

          {selectedVariant && (
            <p>
              Остаток выбранного размера: {selectedVariant.quantity} шт.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
