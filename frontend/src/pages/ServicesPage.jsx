import ServiceCard from "../components/ServiceCard";
import { FaCameraRetro } from "react-icons/fa";
import { GiNotebook } from "react-icons/gi";
import { SlNotebook } from "react-icons/sl";
import { FaLaptopCode } from "react-icons/fa";
import { FaPaintBrush } from "react-icons/fa";
import SuccessPage from "./SuccessPage";



const skillsData =[
  {
    name: "App Developpment",
    icon: <FaLaptopCode className="text-4xl text-primary" />,
    link: "#",
    description:"WIMAX BUSINESS est une entreprise innovante spécialisée dans l'offre de services numériques et de gestion professionnelle. Depuis notre création, nous nous engageons à fournir des solutions de qualité supérieure adaptées aux besoins spécifiques de chaque client",
    aosDeplay: "400",
  },
  {
    name: "Web Designing",
    icon: <GiNotebook className="text-4xl text-primary" />,
    link: "#",
    description:"Notre équipe d'experts passionnés combine créativité, expertise technique et vision stratégique pour accompagner votre croissance. Que vous soyez une petite entreprise ou une grande organisation, nous mettons notre savoir-faire à votre service pour transformer vos défis en opportunités.",
    aosDeplay: "200",
  },
  {
    name: "Graphics Designing",
    icon: <FaCameraRetro className="text-4xl text-primary" />,
    link: "#",
    description:"Avec une approche centrée sur le client et un engagement envers l'excellence, WIMAX BUSINESS est votre partenaire idéal pour réussir dans l'économie numérique d'aujourd'hui. Nous croyons en des relations durables basées sur la confiance, la transparence et des résultats mesurables.",
    aosDeplay: "300",
  },
   {
    name: "Admin management",
    icon: <SlNotebook className="text-4xl text-primary" />,
    link: "#",
    description:"Service complet de gestion immobilière incluant la gestion locative, l'entretien des biens, la relation avec les locataires et le suivi administratif de vos propriétés.",
    aosDeplay: "300",
  },
];

const ServicesPage = () => {
  return <>
    <div className="bg-gray-100 py-12 sm:grid sm:place-items-center ">
      <div className="container">
        {/*header section */}
        <div data-aos ="fade-up" data-aos-delay="300" className="pb-12 text-center space-y-3">
          <h1 data-aos="fade-up" className="text-3xl font-semibold text-blue-600">Explore our Services</h1>
          <p data-aos ="fade-up" data-aos-delay="300" className="text-gray-800  font-semibold">Votre partenaire de confiance pour tous vos besoins en services numériques et gestion professionnelle</p>
        </div>
        {/*Card section */}
        <div data-aos ="fade-up" data-aos-delay="100" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
       {skillsData.map((skill) =>(
          <div 
          key={skill.name}
          className="card space-y-3 sm:space-y-4 p-4" 
          >
            <div>{skill.icon}</div>
            <h1 data-aos ="fade-up" className="text-lg font-extrabold">{skill.name}</h1>
            <p data-aos="fade-up" className="text-gray-800  font-semibold">{skill.description}</p>

         </div>
       ))}
        </div>
        {/*Button section */}
        <div  data-aos="fade-up" data-aos-delay="900" data-aos-offset="0" class="text-center mt-4 sm:mt-8 aos-init aos-animate">
          <button data-aos ="fade-up" data-aos-delay="300" class="primary-btn" _msttexthash="332579" _msthash="29">Pour en savoir plus</button>
        </div>

      </div>
    </div>
  
  </>

};

export default ServicesPage;
