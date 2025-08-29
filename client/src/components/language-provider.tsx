import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    "nav-about": "About",
    "nav-skills": "Skills",
    "nav-services": "Services",
    "nav-projects": "Projects",
    "nav-education": "Education",
    "nav-contact": "Contact",
    "nav-booking": "Book Consultation",
    "header-name": "Dennis Kyalo",
    "header-title": "Software Engineer",
    "about-title": "About Me",
    "about-description": "Motivated and detail-oriented Software Engineer with experience in full-stack development, building scalable web applications, and delivering user-focused solutions. Skilled in both frontend and backend development with a strong foundation in React, JavaScript, Python, and SQL. Passionate about creating clean, responsive, and functional products.",
    "skills-title": "Technical Skills",
    "skills-frontend": "Frontend",
    "skills-backend": "Backend",
    "skills-database": "Database Management",
    "skills-practices": "Development Practices",
    "skills-security": "Authentication & Security",
    "skills-other": "Other",
    "services-title": "Services Offered",
    "service-1-title": "Web Development",
    "service-1-desc": "Development of responsive websites and web applications",
    "service-2-title": "UI/UX Design",
    "service-2-desc": "Designing and implementing interactive UIs with seamless user experiences",
    "service-3-title": "Backend Development",
    "service-3-desc": "Backend development with secure APIs and database integration",
    "service-4-title": "Security & Authentication",
    "service-4-desc": "Error handling, authentication, and role-based access control",
    "service-5-title": "Deployment & Hosting",
    "service-5-desc": "Deployment and hosting on Vercel, Netlify, Render",
    "service-6-title": "Consultation",
    "service-6-desc": "Technical consultation and project planning sessions",
    "projects-title": "Featured Projects",
    "project-1-title": "Jiseti – Corruption Reporting Platform",
    "project-1-desc": "A platform for reporting corruption cases with user/admin roles, JWT authentication, and media uploads.",
    "project-2-title": "Fit App – Gym Member Management",
    "project-2-desc": "A CRUD-based app to manage gym members with search and filter features.",
    "project-3-title": "Bot Battlr – Bot Army Game",
    "project-3-desc": "A fun app where users can enlist, battle, and manage a collection of bots.",
    "education-title": "Education",
    "education-1-title": "Certificate in Software Engineering",
    "education-1-school": "Moringa School – Software Engineering",
    "education-1-date": "February 2025 – August 2025",
    "education-1-status": "Awarded 2025",
    "education-2-title": "Medical Engineering",
    "education-2-school": "Kenya Medical Training College",
    "education-2-date": "April 2021 – October 2023",
    "booking-title": "Book a Consultation",
    "booking-subtitle": "Schedule a consultation to discuss your project needs and requirements.",
    "booking-name": "Full Name",
    "booking-email": "Email Address",
    "booking-phone": "Phone Number",
    "booking-service": "Service Type",
    "booking-service-select": "Select a service",
    "booking-service-web": "Web Development",
    "booking-service-design": "UI/UX Design",
    "booking-service-backend": "Backend Development",
    "booking-service-consultation": "Technical Consultation",
    "booking-date": "Preferred Date",
    "booking-time": "Preferred Time",
    "booking-time-select": "Select a time",
    "booking-message": "Project Details",
    "booking-submit": "Book Consultation",
    "contact-title": "Get In Touch",
    "contact-phone": "Phone",
    "contact-email": "Email",
    "contact-website": "Website",
    "contact-github": "GitHub",
    "footer-text": "© 2025 Dennis Kyalo. All rights reserved."
  },
  sw: {
    "nav-about": "Kuhusu",
    "nav-skills": "Ujuzi",
    "nav-services": "Huduma",
    "nav-projects": "Miradi",
    "nav-education": "Elimu",
    "nav-contact": "Mawasiliano",
    "nav-booking": "Weka Miadi",
    "header-name": "Dennis Kyalo",
    "header-title": "Mhandisi wa Programu",
    "about-title": "Kuhusu Mimi",
    "about-description": "Mhandisi wa programu mwenye motisha na anayezingatia maelezo mengi na uzoefu wa maendeleo ya aina zote, kujenga programu za wavuti zinazoweza kukua, na kutoa ufumbuzi unaolenga watumiaji. Mwenye ujuzi wa maendeleo ya mbele na nyuma na msingi imara wa React, JavaScript, Python, na SQL. Ana shauku ya kuunda bidhaa safi, zinazoweza kujibu, na za kifaida.",
    "skills-title": "Ujuzi wa Kiufundi",
    "services-title": "Huduma Zinazotolewa",
    "projects-title": "Miradi Iliyoangaziwa",
    "education-title": "Elimu",
    "booking-title": "Weka Miadi ya Ushauri",
    "booking-subtitle": "Panga ushauri kujadili mahitaji yako ya mradi na mahitaji.",
    "contact-title": "Wasiliana Nami",
    "footer-text": "© 2025 Dennis Kyalo. Haki zote zimehifadhiwa."
  },
  es: {
    "nav-about": "Acerca de",
    "nav-skills": "Habilidades", 
    "nav-services": "Servicios",
    "nav-projects": "Proyectos",
    "nav-education": "Educación",
    "nav-contact": "Contacto",
    "nav-booking": "Reservar Consulta",
    "header-name": "Dennis Kyalo",
    "header-title": "Ingeniero de Software",
    "about-title": "Acerca de Mí",
    "about-description": "Ingeniero de Software motivado y orientado a los detalles con experiencia en desarrollo full-stack, construcción de aplicaciones web escalables y entrega de soluciones centradas en el usuario. Experto en desarrollo frontend y backend con una base sólida en React, JavaScript, Python y SQL. Apasionado por crear productos limpios, responsivos y funcionales.",
    "skills-title": "Habilidades Técnicas",
    "services-title": "Servicios Ofrecidos",
    "projects-title": "Proyectos Destacados",
    "education-title": "Educación",
    "booking-title": "Reservar una Consulta",
    "contact-title": "Ponerse en Contacto",
    "footer-text": "© 2025 Dennis Kyalo. Todos los derechos reservados."
  },
  fr: {
    "nav-about": "À propos",
    "nav-skills": "Compétences",
    "nav-services": "Services", 
    "nav-projects": "Projets",
    "nav-education": "Éducation",
    "nav-contact": "Contact",
    "nav-booking": "Réserver Consultation",
    "header-name": "Dennis Kyalo",
    "header-title": "Ingénieur Logiciel",
    "about-title": "À Propos de Moi",
    "about-description": "Ingénieur logiciel motivé et soucieux du détail avec une expérience en développement full-stack, construction d'applications web évolutives et livraison de solutions centrées sur l'utilisateur. Compétent en développement frontend et backend avec une base solide en React, JavaScript, Python et SQL. Passionné par la création de produits propres, réactifs et fonctionnels.",
    "skills-title": "Compétences Techniques",
    "services-title": "Services Offerts",
    "projects-title": "Projets en Vedette",
    "education-title": "Éducation",
    "booking-title": "Réserver une Consultation",
    "contact-title": "Entrer en Contact",
    "footer-text": "© 2025 Dennis Kyalo. Tous droits réservés."
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") || "en";
    setLanguage(savedLanguage);
  }, []);

  const changeLanguage = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string): string => {
    return translations[language as keyof typeof translations]?.[key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
