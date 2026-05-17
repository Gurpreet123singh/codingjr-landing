import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Programs from "@/components/programs";
import Testimonials from "@/components/testimonials";
import CTA from "@/components/cta";
import Footer from "@/components/footer";
import Features from "@/components/features";
import Stats from "@/components/stats";
import FAQ from "@/components/faq";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 text-black">

      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-3xl" />

      <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-purple-300/20 blur-3xl" />

      <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-indigo-300/20 blur-3xl" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Stats />
        <Features />
        <About />
        <Programs />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </main>
  );
}