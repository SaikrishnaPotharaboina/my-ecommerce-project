import { useEffect ,useState} from "react";
import axios from "axios";
import { Header } from "../../components/Header";
import { ProductGrids } from "./ProductsGrid";


import "./HomePage.css";

export function HomePage({cart, loadCart}) {
  const [products,setProducts] = useState([]);
  
  useEffect(() => {
    const getHomeData = async () => {
      const response = await axios.get("/api/products");
      setProducts(response.data);
    };
    getHomeData();
  },[]);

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
