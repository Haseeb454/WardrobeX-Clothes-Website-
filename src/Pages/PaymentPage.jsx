import { useState } from "react";
import {
  CardElement,
  useStripe,
  useElements,
  Elements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

// Apni Stripe publishable key yahan daalain (jo Stripe dashboard se milti hai)
const stripePromise = loadStripe("pk_test_51RusW86mkN8Cu6uCQRPca2n2HmTsC4FDPeTTeq9DURoKYotIXMJeNReSETDM7c4YKZH4EmHj8lTev0lY343eRlEa008OHgipXp");

function CheckoutForm({ amount, onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!stripe || !elements) {
      setError("Stripe is not loaded yet.");
      setLoading(false);
      return;
    }

    try {
      // Backend se client secret lein
      const res = await fetch("http://localhost:5000/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amount * 100 }), // paise mein amount
      });
      const { clientSecret, error: backendError } = await res.json();

      if (backendError) {
        setError(backendError);
        setLoading(false);
        return;
      }

      // Stripe se payment confirm karo
      const cardElement = elements.getElement(CardElement);
      const { paymentIntent, error: stripeError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardElement,
          },
        });

      if (stripeError) {
        setError(stripeError.message);
        setLoading(false);
      } else if (paymentIntent.status === "succeeded") {
        onSuccess(); // Payment success pe callback chalayen
        setLoading(false);
      }
    } catch (err) {
      setError("Payment failed. Try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement className="p-3 border rounded" />
      {error && <p className="text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || loading}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        {loading ? "Processing..." : `Pay Rs ${amount}`}
      </button>
    </form>
  );
}

export default function PaymentPage() {
  // Step 1: Customer details state
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Step 2: Payment status
  const [paymentDone, setPaymentDone] = useState(false);

  // Step 3: Cart amount (example ke liye fixed, aap apni logic laga sakte hain)
  const amount = 1000; // Rs 1000

  // Form input handle karne ka function
  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  // Customer detail form submit karna (payment form show karna)
  const [showPayment, setShowPayment] = useState(false);

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (
      !customer.name ||
      !customer.email ||
      !customer.phone ||
      !customer.address
    ) {
      alert("Please fill all customer details.");
      return;
    }
    setShowPayment(true);
  };

  // Payment successful hone pe
  const handlePaymentSuccess = () => {
    setPaymentDone(true);
    // Yahan aap order save kar sakte hain backend mein agar chahein
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-gray-100 rounded shadow-lg mt-10">
      {!paymentDone ? (
        <>
          {!showPayment ? (
            <>
              <h2 className="text-2xl font-bold mb-4">Customer Details</h2>
              <form onSubmit={handleCustomerSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={customer.name}
                  onChange={handleChange}
                  className="w-full p-3 border rounded"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={customer.email}
                  onChange={handleChange}
                  className="w-full p-3 border rounded"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={customer.phone}
                  onChange={handleChange}
                  className="w-full p-3 border rounded"
                  required
                />
                <textarea
                  name="address"
                  placeholder="Address"
                  value={customer.address}
                  onChange={handleChange}
                  className="w-full p-3 border rounded"
                  required
                />
                <button
                  type="submit"
                  className="bg-purple-600 text-white px-6 py-3 rounded hover:bg-purple-700 transition"
                >
                  Continue to Payment
                </button>
              </form>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-4">Card Payment</h2>
              <Elements stripe={stripePromise}>
                <CheckoutForm amount={amount} onSuccess={handlePaymentSuccess} />
              </Elements>
            </>
          )}
        </>
      ) : (
        <div className="text-center p-6 bg-green-100 rounded">
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            ✅ Payment Successful!
          </h2>
          <p>Thank you, {customer.name}. Your order has been placed.</p>
        </div>
      )}
    </div>
  );
}
