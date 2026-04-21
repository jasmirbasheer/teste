export const AppReducer = (state, action) => {
  switch (action.type) {
    case "SET_DATA":
      return { ...state, orders: action.payload };

    case "MARK_DELIVERED":
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.orderId === action.payload && o.status !== "delivered"
            ? { ...o, status: "delivered" }
            : o
        )
      };

    default:
      return state;
  }
};