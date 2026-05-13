import StackCard from "./StackCard";
import {
  CSS,
  Html,
  Js,
  Ts,
  NodeJs,
  ReactJs,
  TailWind,
  Sass,
  Figma,
} from "../assets";

const stacks = [
  { logo: Html, title: "HTML 5", desc: "Markup Language" },
  { logo: CSS, title: "CSS 3", desc: "User Interface" },
  { logo: Js, title: "JavaScript", desc: "Proramming Language" },
  { logo: Ts, title: "TypeScript", desc: "Programming Language" },
  { logo: ReactJs, title: "React JS / Native", desc: "Framework" },
  { logo: NodeJs, title: "Node JS", desc: "Server Environment" },
  { logo: TailWind, title: "TailWind CSS", desc: "User Interface" },
  { logo: Sass, title: "SASS / SCSS", desc: "User Interface" },
  { logo: Figma, title: "Figma", desc: "Design tool" },
];

const AboutSection = () => {
  return (
    <div id="about" className="about-container">
      <div>
        <p>
          A dedicated mobile engineer with 2+ years of experience specializing
          in React Native and React, focused on creating scalable, intuitive
          applications. Skilled in all stages of the development lifecycle and
          strong in cross-platform development with backend integration,
          delivering precise, user-centred solutions.
        </p>
        <div>
          <div>
            <p>
              5<span>+</span>
            </p>
            <p>Projects Done</p>
          </div>
          <div>
            <p>
              3<span>+</span>
            </p>
            <p>Years of Experience</p>
          </div>
        </div>
      </div>
      <div>
        <h1>Essential Tools I Use</h1>
        <p>
          Discover the powerful tools and technologies I use in creating
          exceptional, high-performing websites and applications.
        </p>
        <div>
          {stacks.map((stack) => (
            <StackCard
              key={stack.title}
              logo={stack.logo}
              title={stack.title}
              desc={stack.desc}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
