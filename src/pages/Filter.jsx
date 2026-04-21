import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filter = () => {
  const { state } = useContext(AppContext);
  const [search, setSearch] = useState("");

  const validOrders = state.orders.filter((o) => o.items?.length);

  const filtered = validOrders.filter((o) =>
    o.restaurant.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        data-testid="filter-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((o) => (
        <div key={o.orderId} data-testid="order-item">
          {o.restaurant}
        </div>
      ))}
    </div>
  );
};

export default Filter;