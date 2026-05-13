import { MdArrowOutward } from "react-icons/md";

interface workCardProp {
  img: string;
  title: string;
}
const WorkCard: React.FC<workCardProp> = ({ img, title }) => {
  return (
    <div className="work_card-container">
      <div>
        <img src={img} alt={title} loading="lazy" />
      </div>
      <div>
        <h2>{title}</h2>
        <div>
          <MdArrowOutward size={25} color="black" />
        </div>
      </div>
    </div>
  );
};

export default WorkCard;
