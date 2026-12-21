import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import styles from "./Home.module.css";

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("Все");

  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((res) => setItems(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  // список категорий берём из самих товаров
  const categories = ["Все", ...new Set(items.map((item) => item.category))];

  const filtered =
    category === "Все"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <div className="container">
      <h1>Каталог книг</h1>

      {loading ? (
        <p>Загрузка...</p>
      ) : error ? (
        <p>Не удалось загрузить данные. Проверьте, что json-server запущен.</p>
      ) : (
        <>
          <div className={styles.filters}>
            {categories.map((name) => (
              <button
                key={name}
                className={name === category ? styles.active : styles.button}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filtered.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                author={item.author}
                price={item.price}
                rating={item.rating}
                image={item.image}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
