export default function WhyChooseUs() {
  const benefits = [
    {
      title: "Experienced Specialists",
      description:
        "Highly trained dentists with years of clinical expertise.",
      icon: "👨‍⚕️",
    },
    {
      title: "Modern Equipment",
      description:
        "Advanced dental technology for safer and faster treatment.",
      icon: "🦷",
    },
    {
      title: "Patient First",
      description:
        "Comfortable care with personalized treatment plans.",
      icon: "❤️",
    },
    {
      title: "Affordable Pricing",
      description:
        "Transparent treatment costs with flexible options.",
      icon: "💰",
    },
    {
      title: "Emergency Support",
      description:
        "Quick assistance for urgent dental concerns.",
      icon: "🚑",
    },
    {
      title: "Trusted by Families",
      description:
        "Serving thousands of happy patients across Bengaluru.",
      icon: "🏆",
    },
  ];

  return (
    <section className="py-24 bg-[#F9F6F0]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Why Choose PureSmile?
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            Premium dental care with trusted expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {benefits.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition"
            >
              <div className="text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-[#6B6B6B]">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}