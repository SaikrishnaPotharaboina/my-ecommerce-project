import axios from "axios";
import dayjs from "dayjs";
import { Fragment, useState } from "react";

const BACKEND_URL = "https://ecommerce-backend-ufb9.onrender.com";

export function OrdersDetailsGrid({ order, loadCart }) {
  const [isAdding, setIsAdding] = useState("");
  const [messageProductId, setMessageProductId] = useState(null);

  const addToCart = async (productId) => {
    try {
      setIsAdding(productId);

      await axios.post(`${BACKEND_URL}/api/cart-items`, {
        productId,
        quantity: 1,
      });

      await loadCart();

      setMessageProductId(productId);

      setTimeout(() => {
        setMessageProductId(null);
      }, 2000);
    } catch (err) {
      console.error(err);
    }

    setIsAdding(null);
  };

  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        const product = orderProduct.product;

        return (
          <Fragment key={product.id}>
            <div className="product-image-container">
              {/* PRODUCT IMAGE FIXED */}
              <img
                src={`${BACKEND_URL}/${product.image}`}
                alt={product.name}
              />
            </div>

            <div className="product-details">
              <div className="product-name">{product.name}</div>

              <div className="product-delivery-date">
                Arriving on:{" "}
                {dayjs(orderProduct.estimatedDelivaryTimeMs).format("MMMM D")}
              </div>

              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>

              {/* BUY AGAIN BUTTON FIXED */}
              <button
                className="buy-again-button button-primary"
                onClick={() => addToCart(product.id)}
              >
                <img
                  className="buy-again-icon"
                  src={`${BACKEND_URL}/images/icons/buy-again.png`}
                />
                <span className="buy-again-message">
                  {isAdding === product.id ? "Adding..." : "Add to Cart"}
                </span>
              </button>

              {/* SUCCESS MESSAGE FIXED */}
              {messageProductId === product.id && (
                <div className="added-message">
                  <img
                    src={`${BACKEND_URL}/images/icons/buy-again.png`}
                    className="added-icon"
                  />
                  Added to cart!
                </div>
              )}
            </div>

            <div className="product-actions">
              <a href={`/tracking/${order.id}/${product.id}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
