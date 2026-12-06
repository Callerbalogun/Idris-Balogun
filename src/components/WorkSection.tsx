import WorkCard from "./WorkCard";

const WorkSection = () => {
  return (
    <div id="work" className="work-container">
      <h1>My Portfolio Highlights</h1>
      <div>
        <WorkCard
          img="https://ik.imagekit.io/jivnxg7rg/MSF.png"
          title="Multi Step Form"
        />
        <WorkCard
          img="https://ik.imagekit.io/jivnxg7rg/Proshop.png"
          title="Proshop"
        />
        <WorkCard
          img="https://ik.imagekit.io/jivnxg7rg/Rest-country.png"
          title="Rest Country"
        />
      </div>
    </div>
  );
};

export default WorkSection;
