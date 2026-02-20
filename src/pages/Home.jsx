import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Plans from "../components/Plans";
import HowItWorks from "../components/HowItWorks";
import Reviews from "../components/Reviews";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Plans />
      <HowItWorks />
      <Reviews />
    </>
  );
}

export default Home;