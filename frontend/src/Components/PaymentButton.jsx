import React from "react";
import axios from "axios";

const PaymentButton = ({ productKey }) => {
  const handleCheckout = async () => {
    try {
      const res = await axios.post("http://localhost:4242/create-checkout-session", {
        productKey,
      });
      window.location.href = res.data.url;
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la redirection vers le paiement");
    }
  };

  return (
    <button onClick={handleCheckout} className="btn-primary">
      Payer en ligne
    </button>
  );
};

export default PaymentButton;
