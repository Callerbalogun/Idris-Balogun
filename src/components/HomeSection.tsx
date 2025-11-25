import { Hero, Avatar } from "../assets";
import { useDeviceSize } from "react-device-sizes";
import { FaDownload, FaArrowDown } from "react-icons/fa6";

const HomeSection = () => {
  const { lgUp } = useDeviceSize();

  return (
    <section className="home-container">
      <div>
        <div>
          <img src={Avatar} alt="avatar" height={40} />
          <span></span>
          <p>Available for work</p>
        </div>
        <h1>Building Scalable Modern Websites for the Future.</h1>
        <div>
          <button onClick={() => console.log("Downloading...")}>
            Download CV <FaDownload size={15} />
          </button>
          <button onClick={() => console.log("Going Down...")}>
            Scroll down <FaArrowDown size={15} />
          </button>
        </div>
      </div>
      {lgUp && (
        <div>
          <img src={Hero} alt="hero" loading="lazy" />
        </div>
      )}
    </section>
  );
};

export default HomeSection;
