import React from "react";
import { Link } from "react-router-dom";
import collaboration from "../assets/website/collaboration.jpeg";
import ServicesPage from "./ServicesPage";
import PricingPage from "./PricingPage";
import SuccessPage from "./SuccessPage";

const HomePage = () => {
  return (
    <main>
      <div className="container mx-auto px-6 lg:px-12 min-h-[400px] mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 items-center pt-10">

          {/* IMAGE */}
          <div data-aos="zoom-in" className="order-1 sm:order-2 relative">
            <img
              src={collaboration}
              alt="Collaboration"
              className="w-[400px] h-[250px] object-cover rounded-2xl"
            />

            <div data-aos ="fade-up" data-aos-delay="300" className="absolute -bottom-6 right-4 bg-white  px-4 py-2 rounded-xl shadow-md left-1/2 -translate-x-1/2 text-center">
              <p data-aos ="slider-rigth" data-aos-delay="300" className="text-gray-800  font-extrabold">⭐⭐⭐ Projets</p>
              <h1 className="font-bold">
                300+ <span className="font-serif">Done</span>
              </h1>
            </div>
          </div>

          {/* TEXTE */}
          <div className="space-y-5 order-2 sm:order-1">
            <h1 data-aos ="fade-up" className="text-4xl sm:text-3xl  font-extrabold ">
              <span className="text-gray-800 ">Maprime est un Centre  Digital et de{" "}</span>
              <span className="font-extrabold bg-gradient-to-r from-green-500 to-emerald-700 bg-clip-text text-transparent">Visibilité Professionnelle</span>
            </h1>

            <p data-aos ="fade-up" data-aos-delay="300"  className="text-gray-600 leading-relaxed max-w-xl">
              Nous accompagnons les professionnels en France, au Canada et en Belgique
              pour renforcer leur présence en ligne et sécuriser leur profil Google Business.
            </p>

            <Link to="/services">
              <button  data-aos ="fade-up" data-aos-delay="500" className="primary-btn">Commencez</button>
            </Link>
          </div>

        </div>
      </div>
      <ServicesPage />
      <PricingPage />
      <SuccessPage />
    </main>
    
  );
};

export default HomePage;
