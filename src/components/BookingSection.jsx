import { useState } from "react";
import { WHATSAPP_NUMBER } from "../data/config";

export default function BookingSection() {
  const [service, setService] = useState("");
  const [doctor, setDoctor] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const services = [
    "Teeth Cleaning",
    "Dental Implants",
    "Braces & Aligners",
    "Root Canal",
    "Teeth Whitening",
    "Pediatric Dentistry",
  ];

  const doctors = [
    "Dr. Priya Sharma",
    "Dr. Rahul Mehta",
    "Dr. Anita Rao",
  ];

  const slots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  const bookAppointment = () => {
    if (
      !service ||
      !doctor ||
      !name ||
      !phone ||
      !date ||
      !time
    ) {
      alert("Please complete all fields.");
      return;
    }

    const message = `🦷 *New Appointment Request*

👤 Name: ${name}

📞 Mobile: ${phone}

🏥 Service: ${service}

👨‍⚕️ Doctor: ${doctor}

📅 Preferred Date: ${date}

⏰ Preferred Time: ${time}

Hello PureSmile Team,

I am interested in booking an appointment for the above treatment. Kindly confirm the doctor's availability and appointment slot.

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
      id="booking"
      className="py-24 bg-[#F9F6F0]"
    >
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            Book Appointment
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            Schedule your dental consultation in less than a minute.
          </p>
        </div>

        <div className="bg-white border border-[#E8E4DE] rounded-3xl p-8 md:p-12 shadow-sm">

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium">
                Select Service
              </label>

              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-[#E8E4DE] rounded-xl p-4"
              >
                <option value="">Choose Service</option>

                {services.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Select Doctor
              </label>

              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full border border-[#E8E4DE] rounded-xl p-4"
              >
                <option value="">Choose Doctor</option>

                {doctors.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#E8E4DE] rounded-xl p-4"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Mobile Number
              </label>

              <input
                type="tel"
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[#E8E4DE] rounded-xl p-4"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Preferred Date
              </label>

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-[#E8E4DE] rounded-xl p-4"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Preferred Time
              </label>

              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full border border-[#E8E4DE] rounded-xl p-4"
              >
                <option value="">Select Time</option>

                {slots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button
            onClick={bookAppointment}
            className="w-full mt-8 bg-[#C9A84C] text-white py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition"
          >
            Confirm Appointment on WhatsApp
          </button>

        </div>

      </div>
    </section>
  );
}