import { useState } from "react";
import { Discord, Github, LinkedIn, Twitter, WhatsApp } from "../assets";

const SMs = [
  { name: "Github", logo: Github, link: "https://github.com/callerbalogun" },
  {
    name: "LinkedIn",
    logo: LinkedIn,
    link: "https://www.linkedin.com/in/idris-balogun-747367274",
  },
  {
    name: "Whatsapp",
    logo: WhatsApp,
    link: "https://wa.me/2348175028659?text=Hello,%20I%20would%20like%20to%20create%20a%20project.",
  },
  { name: "Twitter", logo: Twitter, link: "https://x.com/Caller_Official" },
  { name: "Discord", logo: Discord, link: "https://discord.gg/KGgNXGEB" },
];

const ContactSection = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: "",
  });

  return (
    <div id="contact" className="contact-container">
      <section>
        <h1>Contact me for collaboration</h1>
        <p>
          Reach out today to discuss your project needs and start collaborating
          on something amazing!
        </p>
        <div>
          {SMs.map((sm) => (
            <a href={sm.link} target="blank" key={sm.name}>
              <span>
                <img src={sm.logo} alt={sm.name} loading="lazy" />
              </span>
            </a>
          ))}
        </div>
      </section>
      <section>
        <form action="https://formspree.io/f/mdawgzvw" method="POST">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Idris Balogun"
            required
            minLength={3}
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="idris@email.com"
            required
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />
          <label htmlFor="desc">Message</label>
          <textarea
            id="desc"
            name="message"
            placeholder="Hello Idris !"
            required
            minLength={5}
            onChange={(e) => setData({ ...data, message: e.target.value })}
          />
          <button type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
};

export default ContactSection;
