import { FaBars } from "react-icons/fa6";

interface Section {
  id: string | number;
  label: string;
}

interface NavbarProps {
  sections: Section[];
}

const Navbar: React.FC<NavbarProps> = ({ sections }) => {
  return (
    <>
      <div className="nav-container">
        <FaBars color="white" size={20} />
      </div>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>{section.label}</li>
        ))}
      </ul>
    </>
  );
};

export default Navbar;
