import { WHATSAPP_NUMBER } from "../data/config";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-[#F9F6F0]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Find & Contact Us
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            We're here to help you achieve your healthiest smile.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Details */}

          <div className="bg-white p-8 rounded-3xl border border-[#E8E4DE]">

            <h3 className="text-2xl font-semibold mb-8">
              Clinic Information
            </h3>

            <div className="space-y-6">

              <div>
                <h4 className="font-semibold text-lg">
                  📍 Address
                </h4>

                <p className="text-[#6B6B6B] mt-2">
                  42, 2nd Floor,
                  <br />
                  MG Road,
                  <br />
                  Near Trinity Metro Station,
                  <br />
                  Bengaluru - 560001
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  📞 Phone
                </h4>

                <a
                  href="tel:+918892044065"
                  className="text-[#C9A84C] font-medium"
                >
                  +91 88920 44065
                </a>
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  ✉ Email
                </h4>

                <a
                  href="mailto:hello@puresmile.in"
                  className="text-[#C9A84C] font-medium"
                >
                  hello@puresmile.in
                </a>
              </div>

              <div>
                <h4 className="font-semibold text-lg">
                  🕒 Working Hours
                </h4>

                <div className="mt-2 text-[#6B6B6B]">
                  <p>Monday - Saturday</p>
                  <p>9:00 AM - 8:00 PM</p>

                  <p className="mt-3">
                    Sunday - Closed
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-lg text-red-500">
                  🚨 Emergency
                </h4>

                <a
                  href="tel:+918892044065"
                  className="font-medium text-red-500"
                >
                  +91 88920 44065
                </a>
              </div>

              <button
                onClick={() =>
                  window.open(
                    `https://wa.me/${WHATSAPP_NUMBER}`,
                    "_blank"
                  )
                }
                className="mt-4 bg-[#C9A84C] text-white px-6 py-3 rounded-xl hover:opacity-90"
              >
                Chat on WhatsApp
              </button>

            </div>

          </div>

          {/* Map Section */}

          <div
            onClick={() =>
              window.open(
                "https://maps.google.com",
                "_blank"
              )
            }
            className="bg-gray-200 rounded-3xl min-h-[450px] flex items-center justify-center cursor-pointer hover:bg-gray-300 transition"
          >

            <div className="text-center">

              <div className="text-6xl mb-5">
                📍
              </div>

              <h3 className="text-2xl font-semibold">
                View on Google Maps
              </h3>

              <p className="mt-3 text-[#6B6B6B]">
                Click to open location
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}