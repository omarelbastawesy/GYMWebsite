// app/pricing/layout.jsx

export const metadata = {
  title: "GYM Website | Pricing",
  description:
    "Check out our membership plans and pricing options to start your fitness journey.",
};

export default function PricingLayout({ children }) {
  return (
    <div>
      {/* Common layout for pricing pages (header, background, etc.) */}
      {children}
    </div>
  );
}
