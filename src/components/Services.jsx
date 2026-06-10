import { WHATSAPP_NUMBER } from "../data/config";

export default function Services() {
  const services = [
    {
      icon: "🦷",
      title: "Teeth Cleaning",
      description:
        "Professional cleaning for healthier teeth and fresher breath.",
    },
    {
      icon: "😁",
      title: "Braces & Aligners",
      description:
        "Modern orthodontic solutions for a perfectly aligned smile.",
    },
    {
      icon: "🔩",
      title: "Dental Implants",
      description:
        "Permanent replacement for missing teeth with natural results.",
    },
    {
      icon: "🩺",
      title: "Root Canal",
      description:
        "Pain-free root canal treatment using advanced techniques.",
    },
    {
      icon: "✨",
      title: "Teeth Whitening",
      description:
        "Brighten your smile with safe cosmetic whitening solutions.",
    },
    {
      icon: "👶",
      title: "Pediatric Dentistry",
      description:
        "Specialized dental care designed for children and teenagers.",
    },
  ];

  const openWhatsApp = (serviceName) => {
    const message = `Hi there, I'm interested in ${serviceName}. I would like to know more about the treatment, pricing and appointment availability.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our Services
          </h2>

          <p className="text-[#6B6B6B] mt-4 max-w-2xl mx-auto">
            Comprehensive dental care under one roof using advanced
            technology and experienced specialists.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service.title}
              onClick={() => openWhatsApp(service.title)}
              className="border border-[#E8E4DE] rounded-2xl p-8 hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-5">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>

              <p className="text-[#6B6B6B] mb-6">
                {service.description}
              </p>

              <button className="text-[#C9A84C] font-semibold">
                Learn More →
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}