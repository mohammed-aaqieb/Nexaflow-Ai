import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero/Hero";
import Workflow from "@/components/Workflow/Workflow";
import Showcase from "@/components/Showcase/Showcase";
import Pricing from "@/components/Pricing/Pricing";
import FAQ from "@/components/FAQ/FAQ";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Workflow />
      <Showcase/>
      <Pricing />
      <FAQ/>
      <CTA/>
      <Footer/>
    </main>
  );
}