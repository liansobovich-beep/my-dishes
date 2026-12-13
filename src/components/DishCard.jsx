function DishCard({ dish, onDelete, onRaisePrice }) {
  return (
    <div style={{ border: "1px solid gray", margin: "8px", padding: "8px" }}>
      <h3>{dish.name}</h3>
      <p>קטגוריה: {dish.category}</p>
      <p>מחיר: {dish.price} ₪</p>
      <button onClick={() => onRaisePrice(dish.id)}>העלאת מחיר ב-5 ₪</button>
      <button onClick={() => onDelete(dish.id)}>מחיקה 🗑️</button>
    </div>
  );
}

export default DishCard;