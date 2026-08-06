export type PricingPlan = {
  name: string;
  monthly: number | null;
  yearly: number | null;
  description: string;
  popular?: boolean;
  features: string[];
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Launch",
    monthly: 19,
    yearly: 15,
    description: "For individuals getting started.",
    features: [
      "5 AI Workflows",
      "Unlimited Tasks",
      "Email Support",
    ],
  },
  {
    name: "Scale",
    monthly: 49,
    yearly: 39,
    description: "For growing teams.",
    popular: true,
    features: [
      "Unlimited Workflows",
      "Analytics",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    monthly: null,
    yearly: null,
    description: "Custom solution.",
    features: [
      "Unlimited Everything",
      "Dedicated Manager",
      "Custom Integrations",
    ],
  },
];