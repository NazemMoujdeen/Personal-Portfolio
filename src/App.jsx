import Aurora from "./components/Aurora";
import BlurText from "./components/TextAnimation";

function App() {
  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* 1. Navigation Bar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "60px",
          backgroundColor: "black",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10, // Ensures it stays above the Aurora background
          borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div style={{ display: "flex", gap: "30px" }}>
          <button className="nav-btn">About Me</button>
          <button className="nav-btn">Experience</button>
          <button className="nav-btn">Projects</button>
          <button className="nav-btn">Contact Me</button>
        </div>
      </nav>
      {/* 1. Background Layer */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          speed={0.5}
          amplitude={1.2}
        />
      </div>
      <div></div>

      {/* 2. Content Layer */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          color: "white",
          textAlign: "center",
          paddingTop: "20vh",
          display: "flex", // Added flex to center content easily
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Animated Name */}
        <div
          style={{ fontSize: "4rem", fontWeight: "bold", marginBottom: "10px" }}
        >
          <BlurText
            text="Nazem Moujdeen "
            delay={150}
            animateBy="words"
            direction="top"
          />
        </div>

        {/* Animated Title */}
        <div style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
          <BlurText
            text="Aspiring Software engineer"
            delay={50}
            animateBy="letters"
            direction="bottom"
          />
        </div>

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "1rem",
            cursor: "pointer",
            background: "rgba(255, 255, 255, 0.1)", // Semi-transparent backing
            border: "1px solid white",
            color: "white",
            borderRadius: "5px",
          }}
        >
          View Projects
        </button>
      </div>
    </div>
  );
}

export default App;
