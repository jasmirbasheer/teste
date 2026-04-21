const OrderCard = ({ order }) => {
  return (
    <div data-testid="order-item">
      <p>{order.customerName || "Unknown"}</p>
      <p>{order.restaurant}</p>
    </div>
  );
};

export default OrderCard;