import { Globe, Search, Rocket } from "lucide-react";

const benefits = [
  {
    icon: Globe,
    title: "Centralize your learinng",
    description:
      "Everything you need to learn in one place",
  },
  {
    icon: Search,
    title: "Find valuable insides",
    description:
      "AI teacher will help you find and overcome any shortcommings you might have",
  },
  {
    icon: Rocket,
    title: "Boost productivity",
    description: "Save hours each week - focus on real conversations.",
  },
];

export function BenefitsSection() {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 " id="features">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-indigo-600 mb-4 tracking-wide uppercase text-sm">
            BENEFITS
          </div>
          <h2 className="text-4xl lg:text-5xl text-gray-900 mb-6">
            Why You'll Love Logo
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Built by people like you for people like you
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className=" rounded-2xl p-8">
                <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
