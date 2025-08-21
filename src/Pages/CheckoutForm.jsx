// src/Components/CheckoutForm.jsx
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState } from "react";
import { useCart } from "../Context/CartContext";

export default function CheckoutForm({ amount, onPaymentSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const { clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount * 100,
          customer: formData,
        }),
      });

      const { clientSecret } = await res.json();

      const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
          },
        },
      });

      if (error) {
        alert(error.message);
      } else if (paymentIntent.status === "succeeded") {
        alert("✅ Order Placed & Payment Successful!");
        clearCart();
        onPaymentSuccess();
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-b from-gray-900 to-gray-800 text-white p-10 rounded-2xl shadow-2xl max-w-3xl mx-auto mt-12 space-y-8 border border-gray-700"
    >
      {/* Title */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Secure Checkout
        </h2>
        <p className="text-gray-400 mt-2">Fill in your details to place your order</p>
      </div>

      {/* Customer Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          value={formData.email}
          onChange={handleChange}
          className="p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          value={formData.phone}
          onChange={handleChange}
          className="p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          required
          value={formData.city}
          onChange={handleChange}
          className="p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          required
          value={formData.postalCode}
          onChange={handleChange}
          className="p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="text"
          name="address"
          placeholder="Full Address"
          required
          value={formData.address}
          onChange={handleChange}
          className="p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition md:col-span-2"
        />
      </div>

      {/* Notes */}
      <textarea
        name="notes"
        placeholder="Delivery Notes (Optional)"
        value={formData.notes}
        onChange={handleChange}
        className="w-full p-4 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition"
      />

      {/* Payment Section */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 shadow-inner">
        <h3 className="text-lg font-semibold mb-4 text-gray-300 flex items-center gap-2">
          💳 Payment Details
        </h3>
        <CardElement className="p-3 rounded-md bg-gray-800 border border-gray-600" />
      </div>

      {/* Submit */}
      <button
        disabled={!stripe || loading}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition duration-300 text-white py-4 rounded-xl text-lg font-semibold shadow-lg"
      >
        {loading ? "Processing..." : `Place Order & Pay Rs ${amount.toFixed(2)}`}
      </button>

      {/* Footer Note */}
      <p className="text-xs text-center text-gray-500 mt-3">
        🔒 Your payment is secured with Stripe
      </p>
    </form>
  );
}
