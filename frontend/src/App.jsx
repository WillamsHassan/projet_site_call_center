import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import PricingPage from "./pages/PricingPage";
import SuccessPage from "./pages/SuccessPage";
import CancelPage from "./pages/CancelPage";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import StripeContainer from "./Stripe/StripeContainer";


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Aos from "aos";


function App() {
React.useEffect(() => {
  Aos.init({
    duration:800,
    easing:"ease-in-out",
    offset:100,
    delay:100,
  });
  AOS.refresh();
}, []);

  return (
    <div className="App">
      <div className="overflow-x-hidden"></div>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/succes" element={<SuccessPage />} />
          <Route path="/contact" element={<CancelPage />} />
          <Route path="/checkout" element={<StripeContainer />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
