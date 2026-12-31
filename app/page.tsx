import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Ads from "@/components/Ads";
import Testimonials from "@/components/Testimonials";
import Offer from "@/components/Offer";
import Questions from "@/components/Questions";
import About from "@/components/About";
import InquiryForm from "@/components/InquiryForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Showcase />
        <Ads />
        <Testimonials />
        <Offer />
        <About />
        <Questions />
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}
