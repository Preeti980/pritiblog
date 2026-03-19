
"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      monthly: 0,
      yearly: 0,
      description: "Perfect for beginners starting their blog.",
      features: [
        "Create up to 3 posts",
        "Basic analytics",
        "Community support",
        "Standard templates",
      ],
    },
    {
      name: "Pro",
      monthly: 12,
      yearly: 99,
      popular: true,
      description: "Best plan for serious bloggers.",
      features: [
        "Unlimited posts",
        "Advanced analytics",
        "Custom themes",
        "SEO tools",
        "Priority support",
      ],
    },
    {
      name: "Enterprise",
      monthly: 29,
      yearly: 249,
      description: "For teams and professional publishers.",
      features: [
        "Team collaboration",
        "Unlimited posts",
        "Advanced SEO tools",
        "Premium templates",
        "Dedicated support",
      ],
    },
  ];

  return (
    <section className="container mx-auto px-6 py-24">

      {/* Heading */}
      <div className="text-center mb-12">

        <h2 className="text-4xl font-bold text-foreground">
          Simple & Transparent Pricing
        </h2>

        <p className="mt-3 text-muted-foreground">
          Choose the perfect plan for your blogging journey.
        </p>

        {/* Toggle */}
        <div className="flex justify-center mt-6">
          <div className="bg-muted p-1 rounded-full flex items-center gap-2">

            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                !yearly ? "bg-primary text-primary-foreground" : ""
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-2 rounded-full text-sm transition ${
                yearly ? "bg-primary text-primary-foreground" : ""
              }`}
            >
              Yearly
            </button>

          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-10 md:grid-cols-3">

        {plans.map((plan, index) => {
          const price = yearly ? plan.yearly : plan.monthly;

          return (
            <div
              key={index}
              className={`relative rounded-2xl border border-border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl
              ${plan.popular ? "border-primary scale-105 bg-muted/40" : ""}`}
            >

              {plan.popular && (
                <span className="absolute top-4 right-4 text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-semibold">{plan.name}</h3>

              <p className="text-muted-foreground mt-2 text-sm">
                {plan.description}
              </p>

              <div className="mt-6 text-4xl font-bold text-primary">
                {price === 0 ? "Free" : `$${price}`}
                {price !== 0 && (
                  <span className="text-sm text-muted-foreground">
                    /{yearly ? "year" : "month"}
                  </span>
                )}
              </div>

              {/* Features */}
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-muted-foreground">
                    <Check size={18} className="text-primary mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <button
                className={`mt-8 w-full py-3 rounded-lg font-medium transition
                ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-border hover:bg-muted"
                }`}
              >
                Get Started
              </button>

            </div>
          );
        })}
      </div>
    </section>

    
  );
}



