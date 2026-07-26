import React from "react";

export default function StuffForm({ onAdd }) {
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);
    if (!trimmedName || Number.isNaN(numericPrice)) return;
    onAdd(trimmedName, numericPrice);
    setName("");
    setPrice("");
  };

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input id="stuff-name" type="search" placeholder="Banana"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <p>Stuff price</p>
      <input id="stuff-price" type="number" step="0.01" placeholder="15"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />

      <button type="submit">Add Stuff</button>
    </form>
  );
}
