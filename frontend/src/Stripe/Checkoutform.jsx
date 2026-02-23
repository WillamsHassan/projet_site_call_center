import React, { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import axios from "axios";

const Checkoutform = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      setMessage("Stripe n’est pas encore prêt.");
      return;
    }

    if (!price || Number(price) <= 0) {
      setMessage("Veuillez entrer un prix valide.");
      return;
    }

    setLoading(true);
    setMessage("");

    const totalAmount = Number(price) * 100; // centimes

    try {
      /* ============================
          CRÉATION PAYMENT INTENT
      ============================ */
      const paymentRes = await axios.post(
        "http://localhost:8000/stripe/charge",
        {
          service: "Paiement Services",
          amount: totalAmount,
        }
      );

      const clientSecret = paymentRes.data?.payment?.client_secret;
      if (!clientSecret) {
        throw new Error("clientSecret introuvable");
      }

      /* ============================
          CONFIRMATION DU PAIEMENT
      ============================ */
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name,
            email,
          },
        },
      });

      if (result.error) {
        setMessage(result.error.message);
        setLoading(false);
        return;
      }

      if (result.paymentIntent.status !== "succeeded") {
        setMessage("Le paiement n’a pas été confirmé.");
        setLoading(false);
        return;
      }

      setMessage("Paiement réussi. Génération de la facture…");

      /* ============================
         GÉNÉRATION FACTURE PDF
      ============================ */
      const pdfRes = await axios.post(
        "http://localhost:8000/send-invoice",
        {
          name,
          email,
          service: "Paiement Services",
          amount: totalAmount / 100,
        },
        {
          responseType: "arraybuffer", // ⚠️ IMPORTANT
        }
      );

      // Création du PDF
      const blob = new Blob([pdfRes.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      // Ouverture FORCÉE
      const newWindow = window.open(url);
      if (!newWindow) {
        // si popup bloquée → téléchargement automatique
        const link = document.createElement("a");
        link.href = url;
        link.download = "facture.pdf";
        link.click();
      }

      const pdfBlob = new Blob([pdfRes.data], {
        type: "application/pdf",
      });

      const pdfUrl = URL.createObjectURL(pdfBlob);
      window.open(pdfUrl, "_blank");

      setMessage("Facture générée avec succès ");
    } catch (error) {
      console.error(" Erreur paiement / facture :", error);
      setMessage("Une erreur est survenue. Veuillez réessayer.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Paiement Services
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Nom complet"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="email"
            placeholder="Adresse email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="number"
            min="1"
            placeholder="Montant (€)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-indigo-500"
          />

          <div className="border p-3 rounded-md bg-gray-50">
            <CardElement />
          </div>

          <button
            type="submit"
            disabled={!stripe || loading}
            className="w-full primary-btn text-white py-2 rounded-md font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Traitement en cours…" : `Payer ${price || 0} €`}
          </button>

          {message && (
            <p className="text-center text-sm text-red-700 mt-2">
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Checkoutform;
