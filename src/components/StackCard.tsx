interface stackCardProps {
  logo: string;
  title: string;
  desc: string;
}

const StackCard: React.FC<stackCardProps> = ({ logo, title, desc }) => {
  return (
    <div className="stack-container">
      <div>
        <img src={logo} alt={title} />
      </div>
      <div>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
    </div>
  );
};

export default StackCard;
