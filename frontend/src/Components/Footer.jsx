import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaGoogle } from "react-icons/fa";

const FooterLinks = [
  {
    title: "Accueil",
    link: "/#accueil",
  },
  {
    title: "Services",
    link: "/#services",
  },
  {
    title: "Projets",
    link: "/#projets",
  },
  {
    title: "Contact",
    link: "/#contact",
  },
];

const Helplinks = [
  {
    title: "Customer support",
    link: "/#support",
  },
  {
    title: "Delivery Details",
    link: "/#delevery-details",
  },
  {
    title: "Customer support",
    link: "/#support",
  },
  {
    title: "Team & Conditions",
    link: "/#Policy",
  },
];

const Ressourceslinks = [
  {
    title: "Nos campagnes",
    link:"#blogs",
  },
   {
    title: "Services réalisés",
    link:"#patner",
  },
   {
    title: "Nos cotraintes",
    link:"#polyce",
  },
];

const Footer = () => {
  return (<>
    <div className="bg-black/95 text-white ">
      <div className="container">
        <div className="grid md:grid-cols-3 py-5">
          {/*Compagny details */}
          <div className="py-8 px-4 ">
            <h1 className="sm:text-3xl text-xl font-bold sm:text-left text-justify mb-3 flex items-center">Maprime Digital</h1>
            <p className="text-sm">Maprime digital est une startup renommé. Nous accompagnons les professionnels en France, au Canada et en Belgique
              pour renforcer leur présence en ligne et sécuriser leur profil Google Business.</p>
            <br />
            {/* Social Handle */}
            <div className="flex items-center gap-4 mt-6">
              <a href="#">
                <FaFacebook className="text-2xl hover:text-primary duration-300" />
              </a>
              <a href="#">
                <FaInstagram className="text-2xl hover:text-primary duration-300" />
              </a>
              <a href="#">
                <FaLinkedin className="text-2xl hover:text-primary duration-300" />
              </a>
              <a href="#">
                <FaGoogle className="text-2xl hover:text-primary duration-300" />
              </a>
            </div>
          </div>

          {/* Links Section */}

          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">
              
              {/* First colonne */}
                <div>
                <div className="py-8 px-4">
                  <h1 className="text-xl font-bold mb-3">Help</h1>
                  <ul className="space-y-3">
                    {Helplinks.map((link) => (
                      <li key={link.title} className="cursor-pointer hover:translate-x-1  duration-300 hover:text-primary space-x-1 text-gray-400">
                        <span>{link.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Second colonne */}
              <div>
                <div className="py-8 px-4">
                  <h1 className="text-xl font-bold mb-3">Compagny</h1>
                  <ul className="space-y-3">
                    {FooterLinks.map((link) => (
                      <li key={link.title} className="cursor-pointer hover:translate-x-1  duration-300 hover:text-primary space-x-1 text-gray-400">
                        <span>{link.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/*Resources */}
               <div>
                <div className="py-8 px-4">
                  <h1 className="text-xl font-bold mb-3">Ressources</h1>
                  <ul className="space-y-3">
                    {Ressourceslinks.map((link) => (
                      <li key={link.title} className="cursor-pointer hover:translate-x-1  duration-300 hover:text-primary space-x-1 text-gray-400">
                        <span>{link.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
              <p className="text-extrabold">© {new Date().getFullYear()} Maprime Digital. Tous droits réservés</p>
          </div>
        </div>
      </div>
    </div>

  </>
  );
};

export default Footer;
