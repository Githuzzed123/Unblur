// Mock data for Sophographs Photography Website

export const mockData = {
  // Hero section data
  hero: {
    businessName: "Sophographs",
    tagline: "Professional Photography at Affordable Prices",
    subtitle: "Capturing life's precious moments without breaking the budget",
    ctaText: "View Portfolio"
  },

  // About section
  about: {
    title: "About Sophographs",
    description: "We believe that everyone deserves beautiful, professional photography. At Sophographs, we offer high-quality photography services at prices that won't break your budget. Whether it's portraits, landscapes, events, or commercial work, we're passionate about capturing the perfect shot for you.",
    stats: [
      { number: "500+", label: "Happy Clients" },
      { number: "2000+", label: "Photos Taken" },
      { number: "3", label: "Years Experience" },
      { number: "100%", label: "Satisfaction Rate" }
    ]
  },

  // Portfolio categories and images
  portfolio: {
    title: "Our Portfolio",
    subtitle: "Showcasing our diverse range of photography services",
    categories: [
      {
        id: "portraits",
        name: "Portraits",
        description: "Professional headshots and portrait sessions",
        images: [
          {
            id: 1,
            url: "https://images.unsplash.com/photo-1585983549382-4e608379fc1b",
            alt: "Professional male portrait",
            title: "Executive Portrait"
          },
          {
            id: 2,
            url: "https://images.unsplash.com/photo-1742540531234-146d41a8833b",
            alt: "Beauty portrait",
            title: "Beauty Photography"
          },
          {
            id: 3,
            url: "https://images.unsplash.com/photo-1727686679954-7ddd9f857abc",
            alt: "Fashion portrait",
            title: "Fashion Portrait"
          },
          {
            id: 4,
            url: "https://images.unsplash.com/photo-1727686679745-f0fa8bb01a86",
            alt: "Professional portrait",
            title: "Professional Portrait"
          }
        ]
      },
      {
        id: "landscapes",
        name: "Landscapes",
        description: "Breathtaking natural scenery and outdoor photography",
        images: [
          {
            id: 5,
            url: "https://images.unsplash.com/photo-1534218238612-bace67b05bf2",
            alt: "Aerial landscape",
            title: "Aerial View"
          },
          {
            id: 6,
            url: "https://images.unsplash.com/photo-1515961896317-adf9e14bdcc0",
            alt: "Mountain landscape",
            title: "Swiss Alps"
          },
          {
            id: 7,
            url: "https://images.unsplash.com/photo-1605447302541-bd14aa1417ab",
            alt: "Countryside view",
            title: "Countryside"
          },
          {
            id: 8,
            url: "https://images.unsplash.com/photo-1544954617-f5c6b0d16164",
            alt: "Coastal landscape",
            title: "Golden Coast"
          }
        ]
      },
      {
        id: "events",
        name: "Events",
        description: "Weddings, concerts, and special occasions",
        images: [
          {
            id: 9,
            url: "https://images.unsplash.com/photo-1612389930565-6975454dc7cc",
            alt: "Concert event",
            title: "Live Concert"
          },
          {
            id: 10,
            url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4",
            alt: "Stage performance",
            title: "Stage Performance"
          }
        ]
      },
      {
        id: "commercial",
        name: "Commercial",
        description: "Product photography and brand imaging",
        images: [
          {
            id: 11,
            url: "https://images.unsplash.com/photo-1595389294696-ae969ff733a8",
            alt: "Product photography",
            title: "Luxury Products"
          },
          {
            id: 12,
            url: "https://images.unsplash.com/photo-1554866585-cd94860890b7",
            alt: "Beverage photography",
            title: "Brand Photography"
          }
        ]
      }
    ]
  },

  // Services and pricing
  services: {
    title: "Our Services",
    subtitle: "Affordable photography packages tailored to your needs",
    packages: [
      {
        id: 1,
        name: "Portrait Session",
        price: "$99",
        duration: "1 hour",
        features: [
          "30+ edited photos",
          "High-resolution downloads",
          "Online gallery",
          "Professional editing"
        ],
        popular: false
      },
      {
        id: 2,
        name: "Event Coverage",
        price: "$299",
        duration: "4 hours",
        features: [
          "200+ edited photos",
          "Same-day preview",
          "Online gallery",
          "Print release included",
          "Professional editing"
        ],
        popular: true
      },
      {
        id: 3,
        name: "Commercial Shoot",
        price: "$199",
        duration: "2 hours",
        features: [
          "50+ edited photos",
          "Commercial license",
          "Multiple formats",
          "Rush delivery available"
        ],
        popular: false
      }
    ]
  },

  // Testimonials
  testimonials: {
    title: "What Our Clients Say",
    reviews: [
      {
        id: 1,
        name: "Sarah Johnson",
        role: "Bride",
        text: "Sophographs captured our wedding beautifully at such an affordable price. The quality exceeded our expectations!",
        rating: 5
      },
      {
        id: 2,
        name: "Mike Chen",
        role: "Business Owner",
        text: "Professional headshots for my team without the premium price tag. Highly recommend!",
        rating: 5
      },
      {
        id: 3,
        name: "Emily Davis",
        role: "Model",
        text: "Amazing portfolio shots that helped launch my modeling career. Great value for money!",
        rating: 5
      }
    ]
  },

  // Contact information
  contact: {
    title: "Get In Touch",
    subtitle: "Ready to capture your perfect moment?",
    email: "hello@sophographs.com",
    phone: "+1 (555) 123-4567",
    address: "123 Photography Lane, Creative City, CC 12345",
    socialMedia: {
      instagram: "@sophographs",
      facebook: "Sophographs Photography",
      twitter: "@sophographs"
    },
    hours: {
      weekdays: "9:00 AM - 6:00 PM",
      weekends: "10:00 AM - 4:00 PM"
    }
  }
};