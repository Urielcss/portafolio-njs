import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Education from "@/components/sections/Education";
import Strengths from "@/components/sections/Strengths";
import Languages from "@/components/sections/Languages";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Certifications />
      <Education />
      <Strengths />
      <Languages />
    </>
  );
}
