import DishCard from "./DishCard";

function Menu({ dishes, onDelete, onRaisePrice }) {
  if (dishes.length === 0) {
    return <p>אין מנות בתפריט</p>;
  }

  return (
    <div>
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          onDelete={onDelete}
          onRaisePrice={onRaisePrice}
        />
      ))}
    </div>
  );
}

export default Menu;
