export const navigationItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Introduction", href: "/about-us/introduction" },
      { label: "Gallery", href: "/about-us/gallery" },
    ],
  },

  {
    label: "Our Services",
    children: [
      { label: "Career Counselling", href: "/career-counselling" },
      {
        label: "Test Preparation",
        children: [
          {
            label: "IELTS",
            children: [{ label: "General", href: "/ielts/general" }],
          },
          { label: "PTE", href: "/pte" },
          { label: "TOEFL", href: "/toefl" },
          { label: "SAT", href: "/sat" },
        ],
      },
      { label: "Visa Processing", href: "/visa-processing" },

      { label: "Finance Assistance", href: "/finance-assistance" },
      { label: "Admission Guidance", href: "/admission-guidance" },
    ],
  },
  {
    label: "Study Abroad",
    children: [
      {
        label: "Australia",
        href: "/study-abroad/australia",
        image: "/flags/australia.png",
      },
      {
        label: "USA",
        href: "/study-abroad/usa",
        image: "/flags/usa.png",
      },
      {
        label: "New Zealand",
        href: "/study-abroad/new-zealand",
        image: "/flags/newzealand.png",
      },
      {
        label: "Canada",
        href: "/study-abroad/canada",
        image: "/flags/canada.png",
      },
      { label: "UK", href: "/study-abroad/uk", image: "/flags/uk.png" },
      {
        label: "Denmark",
        href: "/study-abroad/denmark",
        image: "/flags/denmark.png",
      },
      {
        label: "Ireland",
        href: "/study-abroad/ireland",
        image: "/flags/ireland.png",
      },
      {
        label: "Japan",
        href: "/study-abroad/japan",
        image: "/flags/japan.png",
      },
      {
        label: "South Korea",
        href: "/study-abroad/south-korea",
        image: "/flags/korea.png",
      },
      {
        label: "Germany",
        href: "/study-abroad/germany",
        image: "/flags/germany.png",
      },
      {
        label: "France",
        href: "/study-abroad/france",
        image: "/flags/france.png",
      },
      {
        label: "Switzerland",
        href: "/study-abroad/switzerland",
        image: "/flags/switzerland.png",
      },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];
