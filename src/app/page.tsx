import Hero from "@/components/Hero";
import Demo from "@/components/Demo";
import Ladder from "@/components/Ladder";
import { Problem, Compare, Specs, Faq, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Demo />
      <Ladder />
      <Compare />
      <Specs />
      <Faq />
      <Footer />
    </>
  );
}
