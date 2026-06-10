import { useEffect, useState } from "react";
import { stats } from "../data/stats";

export default function StatsBar() {
  const [counts, setCounts] = useState(
    stats.map(() => 0)
  );

  useEffect(() => {
    const duration = 2000;
    const steps = 50;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;

      setCounts(
        stats.map((stat) =>
          Math.floor(
            (stat.value * currentStep) / steps
          )
        )
      );

      if (currentStep >= steps) {
        clearInterval(timer);

        setCounts(
          stats.map((stat) => stat.value)
        );
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center"
            >
              <h2 className="text-5xl font-bold text-[#C9A84C]">
                {counts[index]}
                {stat.suffix}
              </h2>

              <p className="mt-3 text-[#6B6B6B]">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}