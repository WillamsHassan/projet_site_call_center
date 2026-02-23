import React from "react";
import design from "../assets/website/design.jpeg";
import gestionpro from "../assets/website/gestionpro.jpeg";
import maintenance from "../assets/website/maintenance.jpeg";
import market from "../assets/website/market.jpeg";
import proprietaire from "../assets/website/proprietaire.jpeg";
import reference from "../assets/website/reference.jpeg";
import Seo from "../assets/website/Seo.jpeg";
import Blogcard from "../Components/Blogcard";
import { useNavigate  } from "react-router-dom";

const BlogsData = [
  {
    id: 1,
    image: gestionpro,
    title: "Gestion de propriétaire",
    description: "Service complet de gestion immobilière incluant la gestion locative, l'entretien des biens, la relation avec les locataires et le suivi administratif de vos propriétés. Protection optimale de votre infrastructure numérique avec surveillance 24/7, mises à jour régulières des systèmes, correctifs de sécurité et sauvegarde automatique de vos données.",
    author: "Someone",
    date: "January 22, 2026",
    price: "100€",
  },
  {
    id: 2,
    image: design,
    title: "Développement de Sites Web Professionnels",
    description: "Conception et développement de sites web modernes, sécurisés et performants, adaptés aux besoins spécifiques de votre entreprise. Nous créons des plateformes sur mesure optimisées pour l’expérience utilisateur, la conversion commerciale et la compatibilité multi-supports (mobile, tablette, desktop). Chaque site est conçu selon des standards professionnels garantissant fiabilité, rapidité et évolutivité.",
    author: "Wimax Business",
    date: "January 22, 2026",
    price: "300€",
  },
  {
    id: 3,
    image: market,
    title: "Marketing Digital & Stratégie de Croissance",
    description: "Mise en place de stratégies marketing digitales complètes orientées performance et acquisition de clients. Nous développons des campagnes ciblées, analysons les indicateurs clés (KPI) et optimisons continuellement vos actions pour maximiser votre retour sur investissement. Notre approche vise à renforcer votre visibilité, générer des leads qualifiés et soutenir durablement votre croissance commerciale.",
    author: "Wimax Business",
    date: "January 22, 2026",
    price: "200€",
  },

  {
    id: 4,
    image: maintenance,
    title: "Maintenance & Mises à Jour Techniques",
    description: "Service complet de maintenance informatique incluant la surveillance continue, les mises à jour régulières, les correctifs de sécurité et l’optimisation des performances. Nous assurons la stabilité de vos systèmes, la protection de vos données et la continuité de vos services afin de garantir un fonctionnement fiable et sécurisé de votre infrastructure numérique.",
    author: "Wimax Business",
    date: "January 22, 2026",
    price: "150€/mois",
  },
  {
    id: 5,
    image: Seo,
    title: "SEO Local & Référencement Géographique",
    description: "Optimisation complète de votre présence locale sur les moteurs de recherche afin d’augmenter votre visibilité dans votre zone géographique. Nous améliorons votre positionnement, optimisons votre fiche Google Business et mettons en place des stratégies de contenu ciblées pour attirer des clients qualifiés proches de votre activité.",
    author: "Wimax Business",
    date: "January 22, 2026",
    price: "300€",
  },
  {
    id: 6,
    image: reference,
    title: "Référencement International & Expansion Digitale",
    description: "Stratégies avancées de référencement international pour développer votre activité sur plusieurs marchés et pays. Nous mettons en place des optimisations multilingues, des structures SEO internationales et des analyses de marché afin de positionner votre entreprise à l’échelle mondiale. Cette approche permet d’accroître votre notoriété et de capter de nouveaux clients à l’international.",
    author: "Wimax Business",
    date: "January 22, 2026",
    price: "250€",
  },
];
const SuccessPage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="bg-gray-100 py-10 pb-14">
        <div className="container">
          <h1 className="my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-semibold">Ours Blogs</h1>
          {/*  Blogs card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {
              BlogsData.map((blog) => (
                <Blogcard key={blog.id} {...blog} />
              ))}
          </div>
          <div className="text-center">
            <button className="primary-btn"  onClick={() => navigate("/checkout")}>Buy Now</button>
          </div>
        </div>
      </div>

    </>
  )


};

export default SuccessPage;
