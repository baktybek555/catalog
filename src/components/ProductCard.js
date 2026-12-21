import { Link } from "react-router-dom";
import styles from "./Card.module.css";

function ProductCard({ id, title, author, price, rating, image }) {
  return (
    <Link to={`/product/${id}`} className={styles.card}>
      <img src={image} alt={title} className={styles.image} />
      <h3>{title}</h3>
      <p>{author}</p>
      <p className={styles.price}>{price} сом</p>
      {/* инлайн-стиль: цвет зависит от рейтинга */}
      <p style={{ color: rating > 4.5 ? "green" : "orange" }}>★ {rating}</p>
    </Link>
  );
}

export default ProductCard;
