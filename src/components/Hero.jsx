export default function Hero() {
  return (
    <section className="bg-[#F9F6F0] min-h-[85vh] flex items-center justify-center px-6">

      <div className="max-w-5xl mx-auto text-center">

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Your Healthiest Smile
          <br />
          Starts Here
        </h1>

        <p className="text-[#6B6B6B] text-lg mt-8 max-w-3xl mx-auto">
          Expert dental care with a gentle touch.
          Trusted by thousands of patients for
          advanced dental treatments and smile makeovers.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-10">

          <button className="bg-[#C9A84C] text-white px-8 py-4 rounded-xl font-semibold">
            Book Appointment
          </button>

          <button className="border border-[#C9A84C] text-[#C9A84C] px-8 py-4 rounded-xl">
            WhatsApp Us
          </button>

        </div>

        <div className="flex flex-wrap justify-center gap-4 mt-10">

          <span className="border border-[#C9A84C] rounded-full px-4 py-2">
            ✓ 15+ Years Experience
          </span>

          <span className="border border-[#C9A84C] rounded-full px-4 py-2">
            ✓ NABH Certified
          </span>

          <span className="border border-[#C9A84C] rounded-full px-4 py-2">
            ✓ 98% Success Rate
          </span>

        </div>

      </div>

    </section>
  );
}