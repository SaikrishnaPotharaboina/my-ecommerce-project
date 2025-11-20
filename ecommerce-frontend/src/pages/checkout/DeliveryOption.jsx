import { formatMoney } from "../../utils/money";
import axios from "axios";
import dayjs from "dayjs";


export function DeliveryOptions({cartItem,deliveryOptions,loadCart}) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "Free Shipping";
        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }
        const updateDeliveyOption = async () => {
          await axios.put(`https://ecommerce-backend-ufb9.onrender.com/api/cart-items/${cartItem.productId}`,{
            deliveryOptionId:deliveryOption.id
          });
          await loadCart();
        };
        return (
          <div key={deliveryOption.id} className="delivery-option" 
            onClick={updateDeliveyOption}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              onChange={()=>{}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd,MMMM D"
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
