import AboutFeatures from "../../Components/AboutComponents/AboutFeatures";
import AboutIntro from "../../Components/AboutComponents/AboutIntro";


export default function About() {
  return (
    <section className="bg-white text-gray-700 overflow-hidden">
      <AboutIntro />
      <AboutFeatures />
    </section>
  );
}
