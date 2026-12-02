import Header from "./Header";
import Hero from "./Hero";
import TrustBar from "./TrustBar";
import FeaturedListings from "./FeaturedListings";
import SignatureCollection from "./SignatureCollection";
import Experience from "./Experience";
import Testimonials from "./Testimonials";
import Advisors from "./Advisors";
import Neighborhoods from "./Neighborhoods";
import Consultation from "./Consultation";
import Footer from "./Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <FeaturedListings />
        <SignatureCollection />
        <Experience />
        <Testimonials />
        <Advisors />
        <Neighborhoods />
        <Consultation />
      </main>
      <Footer />
    </>
  );
}

