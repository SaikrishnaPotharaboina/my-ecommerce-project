import dayjs from "dayjs";
import { CartItemsDetails } from "./CartItemsDetails";
import {DeliveryOptions} from './DeliveryOption'

export function OrderSummaryPage({ cart, deliveryOptions, loadCart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          const selectedDeliveryOption = deliveryOptions.find(
            (deliveryOption) => {
              return deliveryOption.id === cartItem.deliveryOptionId;
            }
          );

          return (
            <div key={cartItem.productId} className="cart-item-container">
              <div className="delivery-date">
                Delivery date:{" "}
                {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd , MMMM D "
                )}
              </div>
              <div className="cart-item-details-grid">
              <CartItemsDetails cartItem={cartItem} loadCart={loadCart} />
              <DeliveryOptions cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
            </div>
          </div>
          );
        })}
    </div>
  );
}
