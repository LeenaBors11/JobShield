import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white">

      <Navbar />

      <main className="w-full min-w-0">

        <Hero />

        <Features />

        <HowItWorks />

      </main>

      <Footer />

    </div>
  );
}

export default Home;