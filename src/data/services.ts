import type { Service } from "@/types/service"; // "type" means it's only for checking

const hair = { id: 1, name: "Hair", slug: "hair" }; // written once, reused below
const nails = { id: 2, name: "Nails", slug: "nails" };
const skincare = { id: 3, name: "Skincare", slug: "skincare" };
const makeup = { id: 4, name: "Makeup & Beauty", slug: "makeup-beauty" };

export const categories = [hair, nails, skincare, makeup]; // one list the page can use for its tabs

export const services: Service[] = [
  // Service[] means a list of services
  {
    id: 1,
    category: hair,
    name: "Haircut & Styling",
    description: "Consultation, haircut and finishing style.",
    price: 20,
    is_from_price: true,
  },
  {
    id: 2,
    category: hair,
    name: "Blow-Dry",
    description: "For everyday styling or special occasions.",
    price: 15,
    is_from_price: true,
  },
  {
    id: 3,
    category: nails,
    name: "Classic Manicure",
    description: "Nail shaping, cuticle care and polish.",
    price: 15,
    is_from_price: false,
  },
  {
    id: 4,
    category: nails,
    name: "Gel Polish",
    description: "Long-lasting gel color.",
    price: 25,
    is_from_price: false,
  },
  {
    id: 5,
    category: skincare,
    name: "Deep Cleansing Facial",
    description: "Cleansing, exfoliation and a face mask.",
    price: 40,
    is_from_price: false,
  },
  {
    id: 6,
    category: skincare,
    name: "Express Facial",
    description: "A shorter cleansing and hydration session.",
    price: 25,
    is_from_price: false,
  },
  {
    id: 7,
    category: makeup,
    name: "Day Makeup",
    description: "A natural look for daytime events.",
    price: 35,
    is_from_price: false,
  },
  {
    id: 8,
    category: makeup,
    name: "Evening Makeup",
    description: "A more defined evening look.",
    price: 50,
    is_from_price: false,
  },
];
