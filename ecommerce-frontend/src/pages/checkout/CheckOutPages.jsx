import axios from "axios";
import { useState, useEffect } from "react";
import { OrderSummaryPage } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummry";
import "./CheckOutPage.css";
import "./checkout-header.css";

const BACKEND_URL = "https://ecommerce-backend-ufb9.onrender.com";

export function CheckOutPages({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchCheckOutData = async () => {
      const response = await axios.get(
        `${BACKEND_URL}/api/delivery-options?expand=estimatedDeliveryTime`
      );
      setDeliveryOptions(response.data);
    };
    fetchCheckOutData();
  }, []);

  useEffect(() => {
    const fetchPaymentSummary = async () => {
      const response = await axios.get(`${BACKEND_URL}/api/payment-summary`);
      setPaymentSummary(response.data);
    };
    fetchPaymentSummary();
  }, [cart]);

  const itemCount = (() => {
    if (!cart) return 0;

    const itemsArray = Array.isArray(cart) ? cart : cart.items ?? null;

    if (itemsArray && Array.isArray(itemsArray)) {
      return itemsArray.reduce((sum, it) => {
        const raw = it?.quantity ?? it?.qty ?? it?.count ?? it?._qty ?? 1;
        const n = Number(raw);
        return sum + (Number.isFinite(n) ? n : 0);
      }, 0);
    }

    const fallback = Number(cart?.totalItems);
    return Number.isFinite(fallback) ? fallback : 0;
  })();

  return (
    <>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo"
                src={`${BACKEND_URL}/images/logo.png`}
              />
              <img className="mobile-logo"
                src={`${BACKEND_URL}/images/mobile-logo.png`}
              />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <a className="return-to-home-link" href="/">
              {itemCount} item{itemCount !== 1 ? "s" : ""}
            </a>
            )
          </div>

          <div className="checkout-header-right-section">
            <img
              src={`${BACKEND_URL}/images/icons/checkout-lock-icon.png`}
            />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummaryPage
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />
          <PaymentSummary
            paymentSummary={paymentSummary}
            loadCart={loadCart}
          />
        </div>
      </div>
    </>
  );
}
