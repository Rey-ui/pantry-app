import AppTabs from "@/components/app-tabs";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { getProducts } from "@/redux/products/operations";
import { useEffect } from "react";

export default function TabLayout() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  return <AppTabs />;
}
