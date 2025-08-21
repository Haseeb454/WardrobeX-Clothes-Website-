// src/App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

// Context
import { CartProvider } from "./Context/CartContext";

// Components
import Navbar from "./Components/Navigation/Navbar";
import UpperNavbar from "./Components/Navigation/UpperNavbar";
import Loader from "./Components/Loader";

// Pages
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Shop from "./Pages/Shop/Shop";
import Contact from "./Pages/Contact/Contact";
import Login from "./Pages/Auth/Login";
import Signup from "./Pages/Auth/Signup";
import CartPage from "./Pages/CartPages/CartPage";

// Import PaymentPage jo aapne banaya hai
import PaymentPage from "../src/Pages/PaymentPage"; // path apne folder structure ke mutabiq change karen

// Page wrapper (ab animation nahi hogi, sirf normal div wrap hoga)
function PageWrapper({ children }) {
  return <div className="page">{children}</div>;
}

// Route handler with loader (sirf loader ka system rakha hai)
function AppRoutes() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) return <Loader />;

  return (
    <div className="pt-18">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
        <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/signup" element={<PageWrapper><Signup /></PageWrapper>} />
        <Route path="/cart" element={<PageWrapper><CartPage /></PageWrapper>} />
        {/* Naya route for payment page */}
        <Route path="/payment" element={<PageWrapper><PaymentPage /></PageWrapper>} />
      </Routes>
    </div>
  );
}

// Main App component wrapped with CartProvider and Router
export default function App() {
  return (
    <Router>
      <CartProvider>
        <UpperNavbar />
        <Navbar />
        <AppRoutes />
      </CartProvider>
    </Router>
  );
}
