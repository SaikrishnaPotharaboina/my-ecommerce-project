import axios from 'axios'
import { Routes ,Route} from 'react-router'
import { useState,useEffect } from 'react'
import { HomePage } from './pages/home/HomePage'
import { CheckOutPages } from './pages/checkout/CheckOutPages'
import { OrdersPage } from './pages/OrdersPage/OrdersPage'
import { TrackingPage } from './pages/Tracking/TrackingPage'


import './App.css'


function App() {
  const [cart ,setCart] = useState([]);

  useEffect(()=>{
    const fetchAppData = async ()=>{
      const response = await axios.get("/api/cart-items?expand=product")
      setCart(response.data);
    };
    fetchAppData();
  },[]);
    
  return (
    <Routes>
      <Route index element={<HomePage cart={cart} /> } />
      <Route path='checkout' element={<CheckOutPages cart={cart} />} />
      <Route path='orders' element={<OrdersPage cart = {cart} />} />
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />} />
    </Routes>
  )
}

export default App
  