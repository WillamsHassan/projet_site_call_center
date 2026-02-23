import React from "react";
import Slider from "react-slick";
import it from "../assets/blog/it.jpeg";
import marketing from "../assets/blog/marketing.jpeg";
import call from "../assets/blog/call.jpeg";

const PricingPage = () => {
  const PricingData = [
    {
      id: 1,
      name: "Williams Hassan – Ingénieur en Développement Logiciel & Technicien Informatique, Wimax Business",
      text: "Notre pôle technique est piloté par un ingénieur en développement logiciel disposant d’une solide expertise en conception d’applications métiers, architectures sécurisées et solutions sur mesure pour entreprises. Nous accompagnons nos clients de la phase d’analyse jusqu’au déploiement, en garantissant performance, sécurité des données et évolutivité des systèmes. Chaque projet est structuré selon des standards professionnels adaptés aux exigences du marché B2B et bien d'autres.",
      img: it,
    },
    {
      id: 2,
      name: "Malick Epossi – Community Manager & Chef marketing, Wimax Business",
      text: "Notre département marketing est dirigé par un expert en stratégie digitale, branding et acquisition de clientèle. Nous mettons en place des campagnes ciblées, mesurables et orientées résultats, incluant la gestion des réseaux sociaux, le référencement stratégique et la communication visuelle professionnelle. L’objectif est clair : accroître la visibilité de votre entreprise, renforcer votre image de marque et générer des opportunités commerciales durables.",
      img: marketing,
    },
    {
      id: 3,
      name: "Jean Jacques – RH & Chef plateau call center, Wimax Business",
      text: "Nos opérations sont supervisées par un responsable expérimenté en gestion des ressources humaines et pilotage de centres d’appels professionnels. Nos agents sont formés aux standards internationaux, à la relation client B2B et B2C, ainsi qu’à la gestion de campagnes complexes (leads, prospection, support et fidélisation). Nous garantissons un service structuré, rigoureux et orienté performance pour représenter votre entreprise avec professionnalisme.",
      img: call,
    },
  ];

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    pauseOnFocus: true,
  };

  return (
    <div className="py-10">
      <div className="container max-w-screen-xl mx-auto">
        <Slider {...settings}>
          {PricingData.map((item) => (
            <div key={item.id} className="px-4">
              <div data-aos="zoom-in" data-aos-delay="300" className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-xl shadow-md bg-white">
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-[250px] w-full sm:w-[220px] object-cover rounded-xl"
                />
                <div data-aos="fade-up" className="space-y-4">
                  <p data-aos ="fade-up" data-aos-delay="100" className="text-gray-700">{item.text}</p>
                  <h2 data-aos="fade-up" className="text-lg font-extrabold">
                    {item.name}
                  </h2>
                </div>
                <p className="text-black/10 text-[12rem] font-serif absolute bottom-0 right-0">,,</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default PricingPage;
