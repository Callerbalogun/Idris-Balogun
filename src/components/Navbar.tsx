import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa6";
import { useDeviceSize } from "react-device-sizes";

interface Section {
  id: string;
  label: string;
}

interface NavbarProps {
  sections: Section[];
  active: string;
  handleClick: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ sections, active, handleClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { smUp } = useDeviceSize();
  useEffect(() => {
    if (smUp) {
      setIsOpen(false);
    }
  }, [smUp]);

  return (
    <>
      <div className="nav-container">
        <FaBars color="white" size={20} onClick={() => setIsOpen(!isOpen)} />
      </div>
      {isOpen && (
        <ul>
          {sections.map((section) => (
            <li
              key={section.id}
              onClick={() => handleClick(section.id)}
              className={active === section.id ? "active" : ""}
            >
              {section.label}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default Navbar;
