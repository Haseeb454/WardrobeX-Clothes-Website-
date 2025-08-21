import { useCart } from "../../Context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../CheckoutForm"; // path ko apne project ke hisaab se adjust karein

const stripePromise = loadStripe("your_stripe_publishable_key_here");

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();
  const [showPayment, setShowPayment] = useState(false);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckoutClick = () => {
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen text-white p-6">
      <div className="max-w-5xl mx-auto bg-gray-900 rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-800">
        <h1 className="text-4xl font-extrabold mb-8 text-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
          Your Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-14">
            <p className="text-gray-400 text-lg mb-6">
              Your cart is currently empty.
            </p>
            <button
              onClick={() => navigate("/shop")}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Cart Items */}
              <div className="md:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center bg-gray-800/80 rounded-2xl shadow-md p-4 border border-gray-700"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full sm:w-28 h-28 object-cover rounded-lg mb-3 sm:mb-0 border border-gray-700"
                    />
                    <div className="flex-1 sm:ml-4">
                      <h2 className="text-lg font-semibold">{item.title}</h2>
                      <p className="text-sm text-gray-400">{item.description}</p>
                      <div className="flex items-center mt-3 space-x-3">
                        <span className="text-lg font-bold text-purple-400">
                          Rs {(item.price * item.quantity).toFixed(2)}
                        </span>
                        <div className="flex items-center border border-gray-600 rounded-full overflow-hidden">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-3 py-1 bg-gray-700"
                          >
                            –
                          </button>
                          <span className="px-4">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="px-3 py-1 bg-gray-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto mt-3 sm:mt-0 bg-red-600 text-white px-4 py-2 rounded-full"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* Checkout Section */}
              <div className="bg-gray-800/80 rounded-2xl p-6 shadow-lg border border-gray-700">
                <h2 className="text-2xl font-bold mb-4 text-purple-400">
                  Order Summary
                </h2>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-semibold">
                    Rs {total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Shipping</span>
                  <span className="font-semibold">Free</span>
                </div>
                <div className="border-t border-gray-700 pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-pink-400">Rs {total.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckoutClick}
                  disabled={showPayment}
                  className={`w-full mt-6 py-3 text-white rounded-full ${
                    showPayment
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-purple-600 to-pink-500"
                  }`}
                >
                  Checkout
                </button>
              </div>
            </div>

            {/* Show payment form only if showPayment true */}
            {showPayment && (
              <Elements stripe={stripePromise}>
                <CheckoutForm
                  amount={total}
                  onPaymentSuccess={handlePaymentSuccess}
                />
              </Elements>
            )}
          </>
        )}
      </div>
    </div>
  );
}
