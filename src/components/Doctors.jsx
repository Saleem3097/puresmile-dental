import { WHATSAPP_NUMBER } from "../data/config";

export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Priya Sharma",
      specialization: "Cosmetic & Restorative Dentistry",
      experience: "12+ Years Experience",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80",
    },
    {
      name: "Dr. Rahul Mehta",
      specialization: "Orthodontics & Aligners",
      experience: "10+ Years Experience",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
    },
    {
      name: "Dr. Anita Rao",
      specialization: "Dental Implants & Surgery",
      experience: "15+ Years Experience",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
    },
  ];

  const contactDoctor = (doctor) => {
    const message = `👋 Hello PureSmile Team,

I would like to consult with *${doctor.name}*.

👨‍⚕️ Doctor: ${doctor.name}

🩺 Specialization: ${doctor.specialization}

Please let me know the consultation availability and next available appointment slot.

Thank you.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <section
      id="doctors"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold">
            Meet Our Specialists
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            Experienced dental professionals dedicated
            to giving you a healthier smile.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="bg-white border border-[#E8E4DE] rounded-3xl overflow-hidden hover:shadow-xl transition duration-300"
            >

              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-80 object-cover"
              />

              <div className="p-8">

                <h3 className="text-2xl font-bold">
                  {doctor.name}
                </h3>

                <p className="text-[#C9A84C] mt-2 font-medium">
                  {doctor.specialization}
                </p>

                <p className="text-[#6B6B6B] mt-3">
                  {doctor.experience}
                </p>

                <button
                  onClick={() =>
                    contactDoctor(doctor)
                  }
                  className="mt-6 w-full bg-[#C9A84C] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
                >
                  Book Consultation
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}