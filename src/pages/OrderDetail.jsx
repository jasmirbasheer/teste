import { useParams } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const OrderDetail = () => {
  const { id } = useParams();
  const { state } = useContext(AppContext);

  const order = state.orders.find((o) => o.orderId === Number(id));

  if (!order) return <p>Order not found</p>;

  return (
    <div>
      <h2>{order.orderId}</h2>
      {order.items.map((item, i) => (
        <p key={i}>
          {item.name} - {item.price * item.quantity}
        </p>
      ))}
    </div>
  );
};

export default OrderDetail;