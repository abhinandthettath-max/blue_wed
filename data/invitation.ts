export const invitation = {
  couple: {
    groom: "Veer",
    bride: "Zara",
    jointName: "Veer & Zara",
    groomDetails: ["Son of Mr. & Mrs. Khan", "M.Tech, PhD", "Software Engineer"],
    brideDetails: ["Daughter of Mr. & Mrs. Pathan", "B.Tech, MBA", "Advocate, High Court"],
    groomProfile: "Measured, warm, and quietly devoted. Veer brings calm to every room he enters.",
    brideProfile: "Graceful, brilliant, and full of light. Zara turns ordinary moments into memories.",
  },
  dateTime: "2026-12-14T17:30:00+05:30",
  displayDate: "14 December 2026",
  displayTime: "5:30 PM onward",
  venue: {
    name: "The Leela Palace",
    city: "Udaipur, Rajasthan",
    address: "Lake Pichola Road, Udaipur, Rajasthan 313001",
  },
  story: [
    {
      year: "2019",
      title: "First Glance",
      copy: "A quiet meeting after a family sangeet became the conversation neither of them wanted to end.",
    },
    {
      year: "2021",
      title: "Across Cities",
      copy: "Flights, handwritten notes, and late-night calls turned distance into devotion.",
    },
    {
      year: "2025",
      title: "The Proposal",
      copy: "Under palace lamps and monsoon clouds, the question arrived softly. The answer did too.",
    },
  ],
  events: [
    {
      time: "10:30 AM",
      title: "Haldi",
      detail: "Marigold courtyard ceremony with family blessings.",
    },
    {
      time: "6:00 PM",
      title: "Sangeet",
      detail: "Royal blue evening with music, mehfil, and dancing.",
    },
    {
      time: "5:30 PM",
      title: "Wedding Ceremony",
      detail: "Varmala, pheras, and reception under the palace arch.",
    },
  ],
  gallery: [
    {
      title: "Palace Garden",
      image: "/assets/palace-arch-background.png",
    },
    {
      title: "Handmade Paper",
      image: "/assets/paper-background.png",
    },
    {
      title: "Floral Welcome",
      image: "/assets/floral-left.png",
    },
  ],
} as const;
