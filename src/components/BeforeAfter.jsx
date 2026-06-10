export default function BeforeAfter() {
  const transformations = [
    {
      title: "Teeth Whitening",
      beforeImage:
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=600&q=80",
    },
    {
      title: "Braces & Aligners",
      beforeImage:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80",
    },
    {
      title: "Dental Implants",
      beforeImage:
        "https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=600&q=80",
      afterImage:
        "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Smile Transformations
          </h2>

          <p className="text-[#6B6B6B] mt-4">
            Real results. Confident smiles.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {transformations.map((item) => (
            <div
              key={item.title}
              className="border border-[#E8E4DE] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >

              <div className="grid grid-cols-2">

                <div className="relative">
                  <img
                    src={item.beforeImage}
                    alt="Before"
                    className="w-full h-64 object-cover"
                  />

                  <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-sm font-medium">
                    Before
                  </div>
                </div>

                <div className="relative">
                  <img
                    src={item.afterImage}
                    alt="After"
                    className="w-full h-64 object-cover"
                  />

                  <div className="absolute bottom-3 right-3 bg-[#C9A84C] text-white px-3 py-1 rounded-full text-sm font-medium">
                    After
                  </div>
                </div>

              </div>

              <div className="p-6 text-center">

                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                <span className="inline-block bg-[#F9F6F0] border border-[#C9A84C] px-4 py-2 rounded-full text-sm">
                  Smile Makeover
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}