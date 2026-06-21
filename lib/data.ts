export type Contractor = {
  id: string;
  name: string;
  company: string;
  city: string;
  state: string;
  services: string[];
  rating: number;
  reviews: number;
  yearsExp: number;
  licensed: boolean;
  insured: boolean;
  phone: string;
  image: string;
  badge?: "Top Rated" | "Featured" | "New";
  responseTime: string;
  jobsCompleted: number;
};

export const contractors: Contractor[] = [
  {
    id: "1",
    name: "Marcus Johnson",
    company: "Johnson Roofing Co.",
    city: "Dallas", state: "TX",
    services: ["Roof Replacement", "Leak Repair", "Shingle Install"],
    rating: 4.9, reviews: 127, yearsExp: 14,
    licensed: true, insured: true,
    phone: "(214) 555-0182",
    image: "MJ",
    badge: "Top Rated",
    responseTime: "Under 1 hour",
    jobsCompleted: 340,
  },
  {
    id: "2",
    name: "Sarah Williams",
    company: "Williams & Sons Roofing",
    city: "Houston", state: "TX",
    services: ["Commercial Roofing", "Storm Damage", "Gutters"],
    rating: 4.8, reviews: 89, yearsExp: 9,
    licensed: true, insured: true,
    phone: "(713) 555-0247",
    image: "SW",
    badge: "Featured",
    responseTime: "Under 2 hours",
    jobsCompleted: 215,
  },
  {
    id: "3",
    name: "David Chen",
    company: "ProRoof Solutions",
    city: "Phoenix", state: "AZ",
    services: ["Flat Roofing", "Tile Roofing", "Inspections"],
    rating: 4.7, reviews: 64, yearsExp: 11,
    licensed: true, insured: true,
    phone: "(602) 555-0391",
    image: "DC",
    responseTime: "Same day",
    jobsCompleted: 178,
  },
  {
    id: "4",
    name: "Mike Torres",
    company: "Torres Elite Roofing",
    city: "San Antonio", state: "TX",
    services: ["Roof Repair", "Metal Roofing", "Emergency Repairs"],
    rating: 4.9, reviews: 203, yearsExp: 18,
    licensed: true, insured: true,
    phone: "(210) 555-0158",
    image: "MT",
    badge: "Top Rated",
    responseTime: "Under 1 hour",
    jobsCompleted: 512,
  },
  {
    id: "5",
    name: "Lisa Park",
    company: "Park Roofing Group",
    city: "Austin", state: "TX",
    services: ["Residential Roofing", "Solar Ready", "Waterproofing"],
    rating: 4.6, reviews: 41, yearsExp: 6,
    licensed: true, insured: true,
    phone: "(512) 555-0274",
    image: "LP",
    badge: "New",
    responseTime: "Under 3 hours",
    jobsCompleted: 98,
  },
  {
    id: "6",
    name: "James Carter",
    company: "Carter & Co. Roofing",
    city: "Dallas", state: "TX",
    services: ["Shingle Repair", "Chimney Flashing", "Insurance Claims"],
    rating: 4.8, reviews: 156, yearsExp: 21,
    licensed: true, insured: true,
    phone: "(972) 555-0419",
    image: "JC",
    responseTime: "Same day",
    jobsCompleted: 630,
  },
];

export const stats = [
  { value: "2,400+", label: "Verified Contractors" },
  { value: "18,000+", label: "Leads Delivered" },
  { value: "47 States", label: "Coverage Across USA" },
  { value: "4.8★", label: "Average Contractor Rating" },
];

export const howItWorks = [
  {
    step: "01",
    title: "Describe Your Project",
    desc: "Tell us what roofing work you need — repair, replacement, or inspection. Takes 60 seconds.",
  },
  {
    step: "02",
    title: "We Match You Instantly",
    desc: "We connect you with 2–3 verified, licensed roofers in your area who are ready to quote.",
  },
  {
    step: "03",
    title: "Compare & Hire",
    desc: "Review profiles, ratings, and past work. Choose who you want and get the job done right.",
  },
];
