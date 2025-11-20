import { formatMoney } from "../../utils/money";
import { useState } from "react";
import axios from "axios";

export function CartItemsDetails({ cartItem, loadCart }) {
  const [isUpdatingQuantity ,setIsUpdatingQuantity] = useState(false);
   const [quantity, setQuantity] = useState(cartItem.quantity);
  const deleteCartItem = async () => {
    await axios.delete(`https://ecommerce-backend-ufb9.onrender.com/api/cart-items/${cartItem.productId}`)
    await loadCart();
  };

  const updateQuantity = async () =>{
    if (isUpdatingQuantity) {
      await axios.put(`https://ecommerce-backend-ufb9.onrender.com/api/cart-items/${cartItem.productId}`, {
        quantity: Number(quantity),
      });
      await loadCart();
      setIsUpdatingQuantity(false);
    } else {
      setIsUpdatingQuantity(true);
    }
  };
  const updateQuantityInput = (event) => {
    setQuantity(event.target.value);
  };

  return (
    <>
      <img className="product-image" src={`https://ecommerce-backend-ufb9.onrender.com/${cartItem.product.image}`} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity: {isUpdatingQuantity
              ? <input type="text" className="quantity-textbox"
                  value={quantity} onChange={updateQuantityInput}
                />
              : <span className="quantity-label">{cartItem.quantity}</span>
            }
          </span>
          <span className="update-quantity-link link-primary" onClick={updateQuantity}>Update</span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
