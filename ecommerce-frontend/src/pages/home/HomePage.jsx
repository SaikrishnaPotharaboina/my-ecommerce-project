import { useEffect, useState } from "react";
import axios from "axios";
import { Header } from "../../components/Header";
import { ProductGrids } from "./ProductsGrid";
import { useSearchParams } from "react-router";

import "./HomePage.css";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  useEffect(() => {
    const getHomeData = async () => {
      // const urlPath = search
      //   ? `/api/products?search=${search}`
      //   : "/api/products";
      // const response = await axios.get(urlPath);

      const urlPath = search
        ? `https://ecommerce-backend-ufb9.onrender.com/api/products?search=${search}`
        : "https://ecommerce-backend-ufb9.onrender.com/api/products";

      const response = await axios.get(urlPath);

      setProducts(response.data);
    };
    getHomeData();
  }, [search]);

  return (
    <>
      <title>Ecommerce Project</title>

      <Header cart={cart} />
      <div className="home-page">
        <ProductGrids products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
