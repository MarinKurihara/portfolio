type PortfolioItem = {
  slug: string
  challenge: string
  solution: string
  role: string
  features: string
  builtWith?: string
  detailImages?: { src: string; alt: string }[]
  title: string
  category: "graphic" | "web" | "ux"
  categoryLabel: string
  image: string
  description: string
  imageClassName: string
}

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "kaxeru-kitchen",
    title: "Kaxeru × Kitchen",
    category: "web",
    categoryLabel: "Website, menu & social media",
    image: "/3.png",
    imageClassName: "object-contain",
    detailImages: [
      { src: "/4.png", alt: "Mobile views of the Kaxeru homepage and food truck page" },
      { src: "/5.png", alt: "Kaxeru news, company profile, services and food truck layouts" },
      { src: "/6.png", alt: "Japanese food truck menu with set meals, toppings and drinks" },
      { src: "/7.png", alt: "Social posts announcing festival dates, locations and a drinks promotion" },
    ],
    description: "For my first design project in Japan, I helped a friend bring their food truck business online and designed the menu customers would see at the truck.",
    challenge: "I knew my friend well, but I found it difficult to picture the design they had in mind.",
    solution: "We met to talk through what they wanted and worked out a visual direction we were both happy with.",
    role: "I designed the WordPress website, food menu and social media posts using the client’s existing logo.",
    features: "Desktop and mobile layouts, an illustrated menu and event posts showing where and when to find the truck.",
    builtWith: "Adobe Photoshop, Adobe Illustrator, WordPress",
  },
  {
    slug: "hokubu-kanko-bus",
    builtWith: "Adobe Photoshop",
    title: "Hokubu Kanko Bus",
    category: "web",
    categoryLabel: "Website design",
    image: "/hokubu-kanko-bus.png",
    imageClassName: "object-contain",
    detailImages: [
      {
        src: "/hokubu-kanko-pages.png",
        alt: "Hokubu Kanko Bus fleet comparison, charter fare guide and booking FAQs",
      },
    ],
    description: "A responsive website design for a charter bus company in Okinawa, Japan.",
    challenge: "How can group organisers compare buses and understand charter costs before requesting a quote?",
    solution: "I paired vehicle photos with seating plans and used diagrams to explain how distance and time affect fares.",
    role: "Website design for desktop and mobile, including the fleet and pricing pages.",
    features: "Bus capacity comparisons, amenity icons, a sample fare calculation and booking FAQs.",
  },
  {
    slug: "garage-door-campaign",
    challenge: "How do you explain a garage door problem to someone scrolling through a busy feed?",
    solution: "I paired garage photos with short headlines and used orange and blue to draw attention to the main point of each post.",
    role: "Social media design and layout",
    features: "Photo-led posts, a repair timer illustration and a warning graphic",
    builtWith: "Adobe Illustrator",
    title: "Social media post design for Garage Door Intel",
    category: "graphic",
    categoryLabel: "Digital campaign",
    image: "/garage_door_intel.png",
    description: "Social media campaign creative developed for Garage Door Intel.",
    imageClassName: "object-cover",
  },
  {
    slug: "atyou",
    challenge: "How can two short words read as one name while keeping the emphasis on “you”?",
    solution: "I placed “you” inside a yellow block and carried the slant of the lettering through to the edges of the block.",
    role: "Logo concept and typography",
    features: "Lowercase lettering, a forward slant and reversed lettering for “you”",
    builtWith: "Adobe Illustrator",
    title: "AtYou logo concept",
    category: "graphic",
    categoryLabel: "Brand identity",
    image: "/atyou.png",
    description: "A clean, contemporary logo concept created for AtYou.",
    imageClassName: "object-contain p-10 md:p-14",
  },
  {
    slug: "garage-door-logo",
    challenge: "How can a small symbol connect a garage door service with technology?",
    solution: "I used the roofline to frame a garage door and drew the panels as circuit paths.",
    role: "Logo design",
    features: "A peaked roof, circuit terminals and a blue-to-violet gradient",
    builtWith: "Adobe Illustrator",
    title: "Garage Door Intel logo mark",
    category: "graphic",
    categoryLabel: "Brand identity",
    image: "/logo_garagegoorintel.png",
    description: "A compact logo mark designed for Garage Door Intel.",
    imageClassName: "object-contain p-12 md:p-16",
  },
  {
    slug: "ai-hostel-concierge",
    challenge: "How can guests get answers after hours or when they speak a different language from the front desk team?",
    solution: "I designed a web chat where guests can ask about check-in, Wi-Fi or luggage storage in their own language.",
    role: "I drew on my hostel experience and IT studies to develop the concept and design the guest chat flow.",
    features: "Guests can ask questions around the clock in their own language and get answers specific to their hostel.",
    builtWith: "React, TypeScript, Next.js, Vercel AI SDK, OpenAI API, GitHub, Codex, Cloudflare Workers",
    title: "AI Hostel Concierge",
    category: "ux",
    categoryLabel: "AI prototype",
    image: "/ai-chatbot.png",
    description:
      "A working AI chatbot prototype designed to help hostel guests get quick answers and reduce repeat enquiries at reception.",
    imageClassName: "object-contain",
  },
]
