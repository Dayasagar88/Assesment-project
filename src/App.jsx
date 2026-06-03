import "./App.css";
import Hero from "./components/Hero";
import FeatureLeft from "./components/FeatureLeft";
import FeatureRight from "./components/FeatureRight";
import Offers from "./components/Offers";
import Testimonial from "./components/Testimonial";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureLeft />
        <FeatureRight />
        <Offers />
        <Testimonial />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
