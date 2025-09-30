import { BotType } from "../types";

export const mockBots: BotType[] = [
  {
    id: 'nautilus-pro',
    name: 'Nautilus Pro ROV',
    description: 'Professional underwater inspection robot for ports and aquaculture',
    fullDescription: 'Nautilus Pro is a rugged remotely operated vehicle designed for port inspections, aquaculture monitoring, and underwater infrastructure checks. It offers 4K video, sonar mapping, and modular payloads for Tunisian coastal operations.',
    price: 2499,
    category: 'Underwater ROV',
    imageUrl: 'https://images.unsplash.com/photo-1504898770365-c8fdd9a4d3f1?q=80&w=1080&auto=format&fit=crop',
    rating: 4.8,
    reviews: 42,
    features: ['4K Camera', 'Sonar Mapping', '200m Depth', 'Modular Payloads'],
    createdBy: 'admin'
  },
  {
    id: 'med-sea-cleaner',
    name: 'Med Sea Cleaner',
    description: 'Autonomous surface robot for waste collection and water sampling',
    fullDescription: 'Med Sea Cleaner autonomously patrols marinas and beaches collecting floating waste and microplastics. Ideal for municipalities and NGOs along the Tunisian coastline. Includes water quality sensors.',
    price: 5990,
    category: 'Surface USV',
    imageUrl: 'https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=1080&auto=format&fit=crop',
    rating: 4.6,
    reviews: 31,
    features: ['Autonomous Navigation', 'Waste Collection', 'Water Sensors', 'Solar Assist'],
    createdBy: 'admin'
  },
  {
    id: 'reef-guardian',
    name: 'Reef Guardian Mini',
    description: 'Compact underwater drone for research, fishing, and SAR',
    fullDescription: 'Reef Guardian Mini is a portable, battery-powered drone suitable for universities, fisheries, and search-and-rescue. Lightweight with easy deployment from small boats common in Tunisia.',
    price: 1799,
    category: 'Underwater Drone',
    imageUrl: 'https://images.unsplash.com/photo-1524386189622-1ffb5d3c5a47?q=80&w=1080&auto=format&fit=crop',
    rating: 4.7,
    reviews: 55,
    features: ['1080p Camera', '100m Depth', 'Tethered Control', 'Drop Module'],
    createdBy: 'admin'
  },
  {
    id: 'harbor-scout',
    name: 'Harbor Scout USV',
    description: 'Survey and security surface vessel for ports and marinas',
    fullDescription: 'Harbor Scout provides hydrographic surveys, perimeter patrol, and live incident response for port authorities in Tunisia. Integrates with VHF and AIS systems.',
    price: 8990,
    category: 'Survey USV',
    imageUrl: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=1080&auto=format&fit=crop',
    rating: 4.5,
    reviews: 22,
    features: ['Multibeam Sonar', 'AIS Integration', 'Thermal Camera', 'Geo-fencing'],
    createdBy: 'admin'
  }
];


