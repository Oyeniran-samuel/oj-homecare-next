export const siteConfig = {
  name: "OJ Home Care",
  url: "https://oj-homecare.vercel.app",
  homeTitle: "Home Care in Metro Atlanta",
  description:
    "Licensed, Medicare-certified home care for families across Metro Atlanta, delivered with compassion and respect.",
  phone: "+14047160100",
  email: "info@ojhomecare.com",
  founder: "Juliana O.",
  logo: "/images/oj-home-care-logo.jpg",
  ogImage: {
    path: "/images/home-onboarding-consultation.jpg",
    width: 1080,
    height: 608,
    alt: "OJ Home Care consultation with a family",
  },
  serviceAreas: [
    {
      name: "Cobb County",
      type: "AdministrativeArea",
      coordinates: { lat: 33.939926, lng: -84.57411 },
    },
    {
      name: "Cherokee County",
      type: "AdministrativeArea",
      coordinates: { lat: 34.244317, lng: -84.475057 },
    },
    {
      name: "Bartow County",
      type: "AdministrativeArea",
      coordinates: { lat: 34.240917, lng: -84.838188 },
    },
    {
      name: "Douglas County",
      type: "AdministrativeArea",
      coordinates: { lat: 33.701242, lng: -84.767314 },
    },
    {
      name: "Forsyth County",
      type: "AdministrativeArea",
      coordinates: { lat: 34.225143, lng: -84.127408 },
    },
    {
      name: "Fulton County",
      type: "AdministrativeArea",
      coordinates: { lat: 33.790034, lng: -84.468182 },
    },
    {
      name: "Gwinnett County",
      type: "AdministrativeArea",
      coordinates: { lat: 33.958756, lng: -84.025735 },
    },
    {
      name: "Paulding County",
      type: "AdministrativeArea",
      coordinates: { lat: 33.92103, lng: -84.867169 },
    },
    {
      name: "Decatur",
      type: "City",
      coordinates: { lat: 33.771067, lng: -84.295784 },
    },
    {
      name: "DeKalb County",
      type: "AdministrativeArea",
      coordinates: { lat: 33.770661, lng: -84.226343 },
    },
  ],
} as const;

export const siteRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/personal-care", priority: 0.8, changeFrequency: "monthly" },
  { path: "/companion-care", priority: 0.8, changeFrequency: "monthly" },
  { path: "/memory-care", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cognitive-wellness", priority: 0.8, changeFrequency: "monthly" },
  { path: "/recovery-care", priority: 0.8, changeFrequency: "monthly" },
  { path: "/chronic-care", priority: 0.8, changeFrequency: "monthly" },
  { path: "/respite-care", priority: 0.8, changeFrequency: "monthly" },
  { path: "/medication-support", priority: 0.8, changeFrequency: "monthly" },
  { path: "/why-oj", priority: 0.7, changeFrequency: "monthly" },
  { path: "/testimonials", priority: 0.6, changeFrequency: "monthly" },
] as const;
