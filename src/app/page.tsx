import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Subscriptions from "@/components/Subscriptions";
import Arrangements from "@/components/Arrangements";
import Florists from "@/components/Florists";
import Workshops from "@/components/Workshops";
import Order from "@/components/Order";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Story />
        <Subscriptions />
        <Arrangements />
        <Florists />
        <Workshops />
        <Order />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
