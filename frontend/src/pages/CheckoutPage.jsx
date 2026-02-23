import React from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

const Checkoutform = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });

    if (error) {
      console.error("Erreur Stripe:", error.message);
    } else {
      console.log("PaymentMethod généré ✅", paymentMethod);

      // Exemple d'envoi au backend
      // await axios.post("http://localhost:5000/api/payment/pay", {
      //   paymentMethodId: paymentMethod.id,
      // });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400 }}>
      <CardElement
        options={{
          hidePostalCode: true,
        }}
      />
      <button type="submit" disabled={!stripe}>
        Payer
      </button>
    </form>
  );
};

export default Checkoutform;
