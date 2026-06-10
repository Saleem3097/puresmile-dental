import { WHATSAPP_NUMBER } from "../data/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1C1C] text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}

          <div>
            <h2 className="text-3xl font-bold text-[#C9A84C]">
              PureSmile
            </h2>

            <p className="mt-4 text-gray-300 leading-relaxed">
              Premium dental care focused on healthy smiles,
              advanced treatments and exceptional patient experience.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <div className="space-y-3">

              <a
                href="#services"
                className="block text-gray-300 hover:text-[#C9A84C]"
              >
                Services
              </a>

              <a
                href="#doctors"
                className="block text-gray-300 hover:text-[#C9A84C]"
              >
                Doctors
              </a>

              <a
                href="#reviews"
                className="block text-gray-300 hover:text-[#C9A84C]"
              >
                Reviews
              </a>

              <a
                href="#contact"
                className="block text-gray-300 hover:text-[#C9A84C]"
              >
                Contact
              </a>

            </div>
          </div>

          {/* Services */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Treatments
            </h3>

            <div className="space-y-3 text-gray-300">

              <p>Dental Implants</p>
              <p>Root Canal</p>
              <p>Teeth Whitening</p>
              <p>Braces & Aligners</p>
              <p>Pediatric Dentistry</p>

            </div>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-xl font-semibold mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 text-gray-300">

              <p>📍 Bengaluru, Karnataka</p>

              <a
                href="tel:+918892044065"
                className="block hover:text-[#C9A84C]"
              >
                📞 +91 88920 44065
              </a>

              <a
                href="mailto:hello@puresmile.in"
                className="block hover:text-[#C9A84C]"
              >
                ✉ hello@puresmile.in
              </a>

            </div>

            <button
              onClick={() =>
                window.open(
                  `https://wa.me/${WHATSAPP_NUMBER}`,
                  "_blank"
                )
              }
              className="mt-6 bg-[#C9A84C] text-white px-5 py-3 rounded-xl hover:opacity-90"
            >
              WhatsApp Us
            </button>

          </div>

        </div>

        {/* Bottom Bar */}

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">

          <p>
            © {currentYear} PureSmile Dental Clinic.
            All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}