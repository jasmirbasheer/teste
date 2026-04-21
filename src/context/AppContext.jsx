import { createContext, useReducer, useEffect } from "react";
import { getToken, getData } from "../services/api";
import { AppReducer } from "../reducer/AppReducer";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, { orders: [] });

  useEffect(() => {
    const fetchData = async () => {
      const token = await getToken();
      const data = await getData(token);
      dispatch({ type: "SET_DATA", payload: data });
    };
    fetchData();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};