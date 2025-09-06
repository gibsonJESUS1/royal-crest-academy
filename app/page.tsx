import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Facilities from "@/components/Facilities";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <NavBar />
      <Hero />
      <Features />
      <Facilities />
      <Footer />
    </main>
  );
}