
import TechCard from "./components/TechCard";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="container">
      <h1>Web technologies I am learning</h1>

      <TechCard
        name="React"
        category="UI library"
        description="Builds user interfaces from reusable components."
      />

      <TechCard
        name="Vite"
        category="Build tool"
        description="Runs a fast development server and bundles the app."
      />

      <TechCard
        name="Vercel"
        category="Hosting"
        description="Builds the app from GitHub and serves it online."
      />

      <TechCard
        name="HTTP/3"
        category="Web Protocol"
        description="Improves website communication using QUIC."
      />

      <Footer name="Mark Adonis Bulao" />
    </main>
  );
}

export default App;
