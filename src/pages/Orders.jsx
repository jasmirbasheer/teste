import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import OrderCard from "../components/OrderCard";

const Orders = () => {
  const { state } = useContext(AppContext);

  const validOrders = state.orders.filter((o) => {
    if (!o.items || o.items.length === 0) return false;
    const validItems = o.items.every((i) => i.quantity > 0);
    return validItems && typeof o.totalAmount === "number";
  });

  return (
    <div>
      {validOrders.map((order) => (
        <OrderCard key={order.orderId} order={order} />
      ))}
    </div>
  );
};

export default Orders;