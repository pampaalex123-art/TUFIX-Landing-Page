import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Features from "./components/Features";
import Communication from "./components/Communication";
import Security from "./components/Security";
import Impact from "./components/Impact";
import Questions from "./components/Questions";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Features />
        <Communication />
        <Security />
        <Impact />
        <Questions />
      </main>
      <Footer />
    </div>
  );
}

