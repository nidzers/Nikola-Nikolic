import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Showcase from "@/components/Showcase";
import Ads from "@/components/Ads";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import Price from "@/components/Price";
import About from "@/components/About";
import InquiryForm from "@/components/InquiryForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Showcase />
        <Ads />
        <Testimonials />
        <Services />
        <Price />
        <About />
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}
