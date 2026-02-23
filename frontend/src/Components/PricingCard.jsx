import React from "react";
import { useNavigate } from "react-router-dom";

const PricingCard = ({ name, price, description, productKey }) => {
  const navigate = useNavigate();

  const handleChoose = () => {
    navigate("/checkout", { state: { productKey, name, price } });
  };

  return (
    <div className="card pricing-card">
      <h3>{name}</h3>
      <p className="price">{price} € / mois</p>
      <p>{description}</p>
      <button onClick={handleChoose}>Choisir cette offre</button>
    </div>
  );
};

export default PricingCard;
