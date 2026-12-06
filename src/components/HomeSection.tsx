import { Image } from "@imagekit/react";
import { Avatar } from "../assets";
import { useDeviceSize } from "react-device-sizes";
import { FaDownload, FaArrowDown } from "react-icons/fa6";
import Images from "./Images";

const HomeSection = () => {
  const { lgUp } = useDeviceSize();

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="home-container">
      <div>
        <div>
          <img src={Avatar} alt="avatar" height={40} />
          <span></span>
          <p>Available for work</p>
        </div>
        <h1>Building Scalable Modern Websites for the Future.</h1>
        <div>
          <a
            href={`${import.meta.env.BASE_URL}Idris%20Balogun%20resume.pdf`}
            download="Idris_Balogun_CV.pdf"
          >
            <button>
              Download CV <FaDownload size={15} />
            </button>
          </a>
          <button onClick={() => handleScroll("footer")}>
            Scroll down <FaArrowDown size={15} />
          </button>
        </div>
      </div>
      {lgUp && (
        <div>
          <Images>
            <Image
              src="https://ik.imagekit.io/jivnxg7rg/gradient-hero.png"
              alt="hero"
            />
          </Images>
        </div>
      )}
    </section>
  );
};

export default HomeSection;
