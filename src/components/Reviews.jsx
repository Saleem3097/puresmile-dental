export default function Reviews() {
  const reviews = [
    {
      name: "Ramesh Kumar",
      treatment: "Root Canal Treatment",
      review:
        "Excellent experience. The procedure was completely painless and the staff made me feel very comfortable throughout the treatment.",
    },
    {
      name: "Sunita Sharma",
      treatment: "Teeth Whitening",
      review:
        "My smile has never looked better. Professional doctors, clean clinic and amazing results. Highly recommended.",
    },
    {
      name: "Vijay Rao",
      treatment: "Dental Implants",
      review:
        "I was nervous before the treatment but Dr. Anita explained everything clearly. The implant feels completely natural.",
    },
    {
      name: "Kavya Nair",
      treatment: "Braces & Aligners",
      review:
        "The aligner treatment was smooth and the results exceeded my expectations. Very happy with the outcome.",
    },
  ];

  return (
    <section
      id="reviews"
      className="py-24 bg-[#F9F6F0]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold">
            What Our Patients Say
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            Trusted by hundreds of happy smiles across Bengaluru.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white border border-[#E8E4DE] rounded-3xl p-8 hover:shadow-xl transition duration-300"
            >

              <div className="text-[#C9A84C] text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-[#1C1C1C] leading-relaxed mb-6">
                "{review.review}"
              </p>

              <div className="border-t border-[#E8E4DE] pt-5">

                <h4 className="font-bold text-lg">
                  {review.name}
                </h4>

                <p className="text-[#6B6B6B] text-sm mt-1">
                  {review.treatment}
                </p>

              </div>

            </div>
          ))}

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white rounded-2xl p-8 text-center border border-[#E8E4DE]">

            <h3 className="text-4xl font-bold text-[#C9A84C]">
              4.9★
            </h3>

            <p className="mt-3 text-[#6B6B6B]">
              Google Rating
            </p>

          </div>

          <div className="bg-white rounded-2xl p-8 text-center border border-[#E8E4DE]">

            <h3 className="text-4xl font-bold text-[#C9A84C]">
              2000+
            </h3>

            <p className="mt-3 text-[#6B6B6B]">
              Happy Patients
            </p>

          </div>

          <div className="bg-white rounded-2xl p-8 text-center border border-[#E8E4DE]">

            <h3 className="text-4xl font-bold text-[#C9A84C]">
              98%
            </h3>

            <p className="mt-3 text-[#6B6B6B]">
              Patient Satisfaction
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}