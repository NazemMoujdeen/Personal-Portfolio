import Aurora from "./components/Aurora";
import BlurText from "./components/TextAnimation";
import "./App.css";

function App() {
  //makes the buttons smoothly scroll to section instead of jumping
  const handleScroll = (e, id) => {
    e.preventDefault(); // prevents the URL from changing
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start", // aligns the top of the section with the top of the container
      });
    }
  };
  return (
    <div className="app-container">
      {/* Navigation bar */}
      <nav className="navbar">
        <div className="nav-links-container">
          <a
            href="#home"
            onClick={(e) => handleScroll(e, "home")}
            className="nav-btn"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => handleScroll(e, "about")}
            className="nav-btn"
          >
            About Me
          </a>
          <a
            href="#experience"
            onClick={(e) => handleScroll(e, "experience")}
            className="nav-btn"
          >
            Experience
          </a>
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, "projects")}
            className="nav-btn"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "contact")}
            className="nav-btn"
          >
            Contact Me
          </a>
        </div>
      </nav>

      {/* Background layer */}
      <div className="background-layer">
        <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          speed={0.5}
          amplitude={1.2}
        />
      </div>

      {/*Content sections */}
      <div className="scroll-container">
        <section id="home" className="full-screen-section">
          <div className="home-content">
            <div className="home-title">
              <BlurText
                text="Nazem Moujdeen"
                delay={150}
                animateBy="words"
                direction="top"
              />
            </div>

            <div className="home-subtitle">
              <BlurText
                text="Aspiring Software engineer"
                delay={50}
                animateBy="letters"
                direction="bottom"
              />
            </div>
          </div>
        </section>

        <section id="about" className="full-screen-section">
          <h2>About Me</h2>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab
            inventore veniam nam provident incidunt officia cumque praesentium,
            sunt corrupti accusantium sequi fuga consectetur velit. Nostrum
            alias quibusdam dicta assumenda fugiat.
          </p>
        </section>

        <section id="experience" className="full-screen-section">
          <h2>Experience</h2>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Necessitatibus assumenda voluptates dolorum nemo possimus obcaecati
            recusandae labore nostrum impedit dolore velit sunt autem iure,
            molestias alias aliquid architecto. Sit, veniam?
          </p>
        </section>

        <section id="projects" className="full-screen-section">
          <h2>Projects</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius
            dolorum iusto totam ipsam fugiat quasi et autem harum ea quos?
            Fugit, nulla assumenda voluptate quidem aliquid iste labore saepe
            eum.
          </p>
        </section>

        <section id="contact" className="full-screen-section">
          <h2>Contact Me</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nesciunt
            aliquam laudantium, in odit dolor nisi sapiente. Et totam molestiae
            magnam perferendis possimus, suscipit sed dicta ab ut doloribus
            dolore error?
          </p>
        </section>
      </div>
    </div>
  );
}

export default App;
