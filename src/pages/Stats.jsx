import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Stats = () => {
  const { state } = useContext(AppContext);

  const validOrders = state.orders.filter((o) => {
    if (!o.items || o.items.length === 0) return false;
    const validItems = o.items.every((i) => i.quantity > 0);
    return validItems && typeof o.totalAmount === "number";
  });

  const stats = validOrders.reduce(
    (acc, o) => {
      if (!o.status) return acc;
      acc.totalOrders++;
      if (o.status === "delivered") acc.deliveredOrders++;
      if (o.status === "cancelled") acc.cancelledOrders++;
      return acc;
    },
    { totalOrders: 0, deliveredOrders: 0, cancelledOrders: 0 }
  );

  window.appState = stats;

  return (
    <div>
      <div data-testid="total-orders">{stats.totalOrders}</div>
      <div data-testid="delivered-orders">{stats.deliveredOrders}</div>
      <div data-testid="cancelled-orders">{stats.cancelledOrders}</div>
    </div>
  );
};

export default Stats;