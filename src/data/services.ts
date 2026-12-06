export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: "Flex Printing",
    description:
      "High-quality flex printing for promotional displays, advertising and business branding.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=800",
  },
  {
    id: 2,
    title: "Banner Printing",
    description:
      "Make your message stand out with professionally printed advertising banners.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=800",
  },
  {
    id: 3,
    title: "Poster Printing",
    description:
      "Eye-catching posters for promotions, events and personal requirements.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=800",
  },
  {
    id: 4,
    title: "Pamphlet Printing",
    description:
      "Professional promotional pamphlets to communicate your brand and message.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=800",
  },
  {
    id: 5,
    title: "Business Cards",
    description:
      "Create a lasting impression with professionally printed business cards.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=800",
  },
  {
    id: 6,
    title: "Offset Printing",
    description:
      "Reliable commercial printing solutions for bulk and large-volume requirements.",
    image: "https://images.unsplash.com/photo-1509223197845-458d87318791?w=800",
  },
];
