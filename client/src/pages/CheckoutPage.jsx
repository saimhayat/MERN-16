import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CartContext } from "../context/CartContext";

// ✅ Zod Schema
const checkoutSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  emailAddress: z.string().email("Invalid email address"),
  streetAddress: z.string().min(5, "Street address is required"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().min(4, "Postal code is required"),
  country: z.string().min(2, "Country is required"),
  cardNumber: z.string().regex(/^\d{16}$/, "Card number must be 16 digits"),
  nameOnCard: z.string().min(2, "Name on card is required"),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Expiry must be MM/YY"),
  cvv: z.string().regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
});

const CheckoutPage = () => {
  const { cart, setCart } = useContext(CartContext);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxRate = 0.05;
  const taxes = subtotal * taxRate;
  const total = subtotal + taxes;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(checkoutSchema),
  });

  const onSubmit = (data) => {
    console.log("✅ Order data:", data);

    alert("🎉 Order placed successfully!");
    // Optionally clear cart
    setCart([]);
    reset();
  };

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <h2 className="checkout-title">🧾 Checkout</h2>

        <div className="checkout-content-grid">
          {/* Left Column: Form */}
          <form className="checkout-form-main" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-sections-two-columns">
              {/* Shipping Info */}
              <div className="shipping-details-section">
                <h3 className="form-section-title">Shipping Information</h3>

                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" {...register("fullName")} />
                  {errors.fullName && <p className="error">{errors.fullName.message}</p>}
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" {...register("emailAddress")} />
                  {errors.emailAddress && <p className="error">{errors.emailAddress.message}</p>}
                </div>

                <div className="form-group">
                  <label>Street Address</label>
                  <input type="text" {...register("streetAddress")} />
                  {errors.streetAddress && <p className="error">{errors.streetAddress.message}</p>}
                </div>

                <div className="form-group">
                  <label>City</label>
                  <input type="text" {...register("city")} />
                  {errors.city && <p className="error">{errors.city.message}</p>}
                </div>

                <div className="form-group">
                  <label>Postal Code</label>
                  <input type="text" {...register("postalCode")} />
                  {errors.postalCode && <p className="error">{errors.postalCode.message}</p>}
                </div>

                <div className="form-group">
                  <label>Country</label>
                  <input type="text" {...register("country")} />
                  {errors.country && <p className="error">{errors.country.message}</p>}
                </div>
              </div>

              {/* Payment Info */}
              <div className="payment-details-section">
                <h3 className="form-section-title">Payment Details</h3>

                <div className="form-group">
                  <label>Card Number</label>
                  <input type="text" {...register("cardNumber")} />
                  {errors.cardNumber && <p className="error">{errors.cardNumber.message}</p>}
                </div>

                <div className="form-group">
                  <label>Name on Card</label>
                  <input type="text" {...register("nameOnCard")} />
                  {errors.nameOnCard && <p className="error">{errors.nameOnCard.message}</p>}
                </div>

                <div className="form-group">
                  <label>Expiry Date (MM/YY)</label>
                  <input type="text" {...register("expiryDate")} />
                  {errors.expiryDate && <p className="error">{errors.expiryDate.message}</p>}
                </div>

                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" {...register("cvv")} />
                  {errors.cvv && <p className="error">{errors.cvv.message}</p>}
                </div>
              </div>
            </div>

            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>

          {/* Right Column: Order Summary */}
          <div className="cart-summary-box">
            <h3 className="summary-section-title">Order Summary</h3>

            <div className="order-items-list">
              {cart.map((item) => (
                <div key={item._id} className="order-item">
                  <span>{item.title} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <hr />

            <div className="cart-summary-line">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-line">
              <span>Taxes (5%):</span>
              <span>${taxes.toFixed(2)}</span>
            </div>
            <div className="cart-total-line">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
