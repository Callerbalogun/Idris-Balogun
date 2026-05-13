import WorkCard from "./WorkCard";
import { MultiStep, Proshop, RestCountry } from "../assets";

const WorkSection = () => {
  return (
    <div id="work" className="work-container">
      <h1>My Portfolio Highlights</h1>
      <div>
        <WorkCard img={MultiStep} title="Multi Step Form" />
        <WorkCard img={Proshop} title="Proshop" />
        <WorkCard img={RestCountry} title="Rest Country" />
      </div>
    </div>
  );
};

export default WorkSection;
