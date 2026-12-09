const [search, setSearch] = useState("");
const [categoryId, setCategoryId] = useState(""); // "" означает «Все категории»
const [sortOrder, setSortOrder] = useState("");   // "price_asc" | "price_desc"
const enrichedProducts = products.map((item) =>
  enrichProduct(item, categories, orders)
);
const visibleProducts = enrichedProducts
  .filter((item) => {
    if (categoryId && String(item.category_id) !== categoryId) {
      return false;
    }
    const query = search.trim().toLowerCase();
    if (!query) {
      return true;
    }
    return (
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  })
  .sort((a, b) => {
    if (sortOrder === "price_asc") {
      return a.discountedPrice - b.discountedPrice;
    }
    if (sortOrder === "price_desc") {
      return b.discountedPrice - a.discountedPrice;
    }
    return 0;
  });

  const handleQuantityChange = (event) => {
const raw = event.target.value;
if (!/^\d*$/.test(raw)) {
setFieldError("Введите целое положительное число.");
return;
}
if (selectedVariant && Number(raw) > selectedVariant.quantity) {
setFieldError(`Доступно не более ${selectedVariant.quantity} шт.`);
return;
}
setFieldError("");
setQuantity(raw);
};

{user?.role === "admin" && (
<button
type="button"
className="btn btn-danger"
onClick={() => handleDeleteItem(order.id, item.id)}
>
Удалить позицию
</button>
)}