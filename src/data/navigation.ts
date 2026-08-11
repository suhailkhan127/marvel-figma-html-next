// Single source of truth for site navigation + sitemap, derived from the live
// Marvel Orthodontics site (marvelorthodontics.com.au) — see SITEMAP.md.
// Every menu is a plain dropdown; leaves nest directly under their hub route.
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[]; // dropdown items
}

export const navigation: NavItem[] = [
  {
    label: "New Patients",
    href: "/new-patients",
    children: [
      { label: "Patient Journey", href: "/new-patients/patient-journey" },
      { label: "Problems We Can Solve", href: "/new-patients/problems-we-can-solve" },
      { label: "Orthodontist vs Dentist", href: "/new-patients/orthodontist-vs-dentist" },
      { label: "FAQs", href: "/new-patients/faqs" },
      { label: "Patient Form", href: "/new-patients/patient-form" },
    ],
  },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      { label: "Invisalign®", href: "/treatments/invisalign" },
      { label: "Braces", href: "/treatments/braces" },
      { label: "Child Orthodontics", href: "/treatments/child-orthodontics" },
      { label: "Spark Aligners", href: "/treatments/spark-aligners" },
    ],
  },
  { label: "Marvellous Smiles", href: "/marvellous-smiles" },
  { label: "Cost", href: "/cost" },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Meet Our Orthodontists", href: "/about-us/meet-our-orthodontists" },
      { label: "Meet Our Team", href: "/about-us/meet-our-team" },
      { label: "Our Community", href: "/about-us/our-community" },
      { label: "Blog", href: "/about-us/blog" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact-us",
    children: [
      { label: "Gordon", href: "/contact-us/gordon" },
      { label: "Hurstville", href: "/contact-us/hurstville" },
    ],
  },
];

// Utility bar — top strip above the header.
export const utilityLinks = {
  dentistReferrals: { label: "Dentist Referrals", href: "/dentist-referrals" },
  mandarin: { label: "中文", href: "/orthodontic-consultation-mandarin" },
  gordon: { label: "Gordon", tel: "0291221900", display: "(02) 9122 1900" },
  hurstville: { label: "Hurstville", tel: "0295708804", display: "(02) 9570 8804" },
};

// Header CTA — "Book a Consultation" with its two-item dropdown.
export const headerCta = {
  label: "Book a Consultation",
  href: "/book-a-consultation",
  children: [
    { label: "Request an orthodontics consultation", href: "/book-a-consultation/orthodontic-consultation" },
    { label: "Complimentary Invisalign® Assessment", href: "/book-a-consultation/free-invisalign-consultation" },
  ] as NavItem[],
};

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookies Policy", href: "/cookies-policy" },
];
