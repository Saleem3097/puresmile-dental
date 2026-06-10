import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import BookingSection from "./components/BookingSection";
import Doctors from "./components/Doctors";
import BeforeAfter from "./components/BeforeAfter";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFAB from "./components/WhatsAppFAB";

export default function App() {
  return (
    <div className="bg-white text-[#1C1C1C]">

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Clinic Statistics */}
      <StatsBar />

      {/* Services */}
      <Services />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Appointment Booking */}
      <BookingSection />

      {/* Doctors */}
      <Doctors />

      {/* Smile Transformations */}
      <BeforeAfter />

      {/* Patient Reviews */}
      <Reviews />

      {/* FAQ */}
      <FAQ />

      {/* Contact Information */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppFAB />

    </div>
  );
}