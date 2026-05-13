import {
  AboutSection,
  ContactSection,
  Header,
  HomeSection,
  WorkSection,
} from "./components";

function App() {
  const year = new Date().getFullYear();

  return (
    <div className="main-container">
      <Header />
      <main>
        <HomeSection />
        <AboutSection />
        <WorkSection />
        <ContactSection />
      </main>
      <footer id="footer">
        <span>&copy; {year}</span> Callerbalogun
      </footer>
    </div>
  );
}

export default App;
