import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Are dental treatments painful?",
      answer:
        "Most modern dental procedures are virtually painless. We use advanced anesthesia techniques and patient comfort measures throughout treatment.",
    },
    {
      question: "Do you provide dental implants?",
      answer:
        "Yes. We offer single tooth implants, multiple implants and full mouth implant solutions performed by experienced specialists.",
    },
    {
      question: "How long does teeth whitening last?",
      answer:
        "Professional teeth whitening results can last from 6 months to 2 years depending on oral hygiene, diet and lifestyle habits.",
    },
    {
      question: "Do you treat children?",
      answer:
        "Absolutely. Our pediatric dentistry services are designed specifically for children with a gentle and friendly approach.",
    },
    {
      question: "Can I book an appointment through WhatsApp?",
      answer:
        "Yes. You can book directly through our appointment form or by clicking any WhatsApp button on the website.",
    },
    {
      question: "Do you accept emergency dental cases?",
      answer:
        "Yes. We handle dental emergencies including severe tooth pain, broken teeth, infections and accidental dental injuries.",
    },
  ];

  const toggleFAQ = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section
      id="faq"
      className="py-24 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold">
            Frequently Asked Questions
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            Answers to the most common questions from our patients.
          </p>

        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[#E8E4DE] rounded-2xl overflow-hidden"
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left px-6 py-5 bg-white hover:bg-[#F9F6F0] transition"
              >

                <span className="font-semibold text-lg">
                  {faq.question}
                </span>

                <span className="text-2xl text-[#C9A84C]">
                  {openIndex === index ? "−" : "+"}
                </span>

              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-[#6B6B6B] leading-relaxed">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}