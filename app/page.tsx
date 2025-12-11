import Hero from "../components/Hero/Hero";
import JoinUs from "../components/JoinUs/JoinUs";
import Features from "../components/Features/Features";
import Sale from "../components/Sale/Sale";
import Pricing from "../components/Pricing/Pricing";
import Gallery from "../components/Gallery/Gallery";
import Trainers from "../components/Trainers/Trainers";
import Summer from "../components/Summer/Summer";
import "./globals.css";

export const metadata = {
  title: {
    default: "GYM Website",
    template: " | My Website",
  },
  description: "Build Your Body and Fitness with Professional Touch",
};

const Home = () => {
  return (
    <div>
      <Hero />
      <JoinUs />
      <Features />
      <Sale />
      <div className="background">
        <Pricing />
        <Gallery />
      </div>
      <Trainers />
      <Summer />
    </div>
  );
};
export default Home;
