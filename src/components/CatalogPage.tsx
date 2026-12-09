import { useMemo, useState } from "react";
import type { Product, Category } from "../types";
import ProductCard from "./ProductCard";

interface CatalogPageProps {
  products: Product[];
  categories: Category[];
  onProductClick: (productId: number) => void;
}

function CatalogPage({
  products,
  categories,
  onProductClick,
}: CatalogPageProps) {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        categoryId === "all" ||
        product.category_id === Number(categoryId);

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort(
        (a, b) => a.base_price - b.base_price
      );
    } else if (sortBy === "price-desc") {
      result = [...result].sort(
        (a, b) => b.base_price - a.base_price
      );
    }

    return result;
  }, [products, search, categoryId, sortBy]);

  return (
    <section>
      <h2>Каталог товаров</h2>

      <div className="catalog-controls">
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={categoryId}
          onChange={(event) => setCategoryId(event.target.value)}
        >
          <option value="all">Все категории</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="default">Без сортировки</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
        </select>
      </div>

      <div className="catalog-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              finalPrice={product.base_price}
              hasDiscount={false}
              onClick={onProductClick}
            />
          ))
        ) : (
          <p>Товары не найдены.</p>
        )}
      </div>
    </section>
  );
}

export default CatalogPage;
