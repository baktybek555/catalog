import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import styles from "./Product.module.css";

function Product() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/products/${id}`)
      .then((res) => setItem(res.data))
      .catch(() => setItem(null))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="container">
      <Link to="/" className={styles.back}>
        ← Назад
      </Link>

      {loading ? (
        <p>Загрузка...</p>
      ) : !item ? (
        <p>Товар не найден (или не запущен json-server).</p>
      ) : (
        <div className={styles.product}>
          <img src={item.image} alt={item.title} className={styles.image} />
          <div className={styles.info}>
            <h1>{item.title}</h1>
            <p>{item.author}</p>
            <h2>{item.price} сом</h2>
            <p style={{ color: item.rating > 4.5 ? "green" : "orange" }}>
              ★ {item.rating}
            </p>
            {item.inStock ? (
              <p className={styles.inStock}>В наличии</p>
            ) : (
              <p className={styles.outOfStock}>Нет в наличии</p>
            )}
            <p>{item.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Product;
