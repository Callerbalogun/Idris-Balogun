import { useState } from "react";
import Navbar from "./Navbar";

const sections = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
];

const Header = () => {
  const [activeSection, setActiveSection] = useState("home");

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setActiveSection(id);
  };

  return (
    <div className="header-container">
      <img
        src={`${import.meta.env.BASE_URL}IB_White.png`}
        alt="Logo"
        height={30}
        width={100}
      />
      <div>
        {sections.slice(0, 3).map((section) => (
          <span
            key={section.id}
            onClick={() => handleClick(section.id)}
            className={activeSection === section.id ? "active" : ""}
          >
            {section.label}
          </span>
        ))}
      </div>
      <button onClick={() => handleClick("contact")}>Contact Me</button>
      <Navbar
        sections={sections}
        active={activeSection}
        handleClick={handleClick}
      />
    </div>
  );
};

export default Header;
