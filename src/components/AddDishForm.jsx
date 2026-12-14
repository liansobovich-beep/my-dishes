import { useState } from "react";

function AddDishForm({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  function handleAdd() {
    if (name === "" || price === "" || category === "") return;
    onAdd({ name, price: Number(price), category });
    setName("");
    setPrice("");
    setCategory("");
  }

  return (
    <div>
      <input
        placeholder="שם המנה"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="מחיר"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        placeholder="קטגוריה"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button onClick={handleAdd}>הוספה ➕</button>
    </div>
  );
}

export default AddDishForm;
