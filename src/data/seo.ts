import type { Metadata } from 'next';

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords?: string;
  canonical: string;
  robots?: string;
  openGraph: {
    siteName: string;
    title: string;
    description: string;
    url: string;
    image: string;
    locale: string;
  };
  twitter: {
    title: string;
    description: string;
    image: string;
  };
  jsonLd: Array<Record<string, unknown>>;
}

export const PAGE_SEO: Record<string, PageSeoConfig> = {
  "/": {
    "title": "Best Hotel in Manali | Family Hotel at Affordable Rates",
    "description": "Looking for a hotel in Manali? Stay at Dale View on Kanyal Road with 32 spacious rooms, mountain and apple orchard views. Check tariffs and book directly.",
    "keywords": "hotel in Manali, mountain view hotel in Manali; Manali hotel booking; Kanyal Road hotel",
    "canonical": "https://daleviewhotel.com/",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Hotel in Manali with Mountain Views | Dale View",
      "description": "Explore Dale View, a hotel in Manali with spacious rooms, mountain scenery and apple orchard views. Check tariffs and plan your stay directly.",
      "url": "https://daleviewhotel.com/",
      "image": "/assets/images/real/hotel_client_2.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Hotel in Manali with Mountain Views | Dale View",
      "description": "Explore Dale View, a hotel in Manali with spacious rooms, mountain scenery and apple orchard views. Check tariffs and plan your stay directly.",
      "image": "/assets/images/real/hotel_client_2.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Looking for a hotel in Manali? Stay at Dale View on Kanyal Road with 32 spacious rooms, mountain and apple orchard views. Check tariffs and book directly.",
        "url": "https://daleviewhotel.com/",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do couples need to book in advance or at arrival?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Couples can book in advance, preventing any inconvenience afterwards, making it the best hotel in Manali for couples."
            }
          },
          {
            "@type": "Question",
            "name": "When should I check in to your hotel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can check in to our hotel between 1:00 pm and 11:00 pm to avoid any further hassle. You can get in touch with us directly to ask several questions regarding this."
            }
          },
          {
            "@type": "Question",
            "name": "Are breakfast and dinner charges separate from the room tariff?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Breakfast is included in our room tariff, however, our standard room service does not include dinner."
            }
          },
          {
            "@type": "Question",
            "name": "How do I reserve rooms for the family at your hotel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can directly call us at +91 6284106536 or fill out the form provided on our official website to reserve the room for your family in advance."
            }
          },
          {
            "@type": "Question",
            "name": "How much advance payment is required while booking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "An advance payment depends on the particular booking platform you choose, allowing you to pay at the hotel or make an advance payment."
            }
          },
          {
            "@type": "Question",
            "name": "Is parking included in charges or is it complimentary?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Parking is complimentary with our room services, providing you with a secure and safe area for your vehicle."
            }
          }
        ]
      }
    ]
  },
  "/about": {
    "title": "About Our Hotel in Simsa Manali | Dale View",
    "description": "Discover our hotel in Simsa Manali on Kanyal Road. Learn about Dale View by Carlton Suites, its spacious rooms, apple orchard scenery and warm hospitality.",
    "keywords": "hotel in Simsa Manali, Kanyal Road hotel Manali; apple orchard hotel Manali; Dale View by Carlton Suites",
    "canonical": "https://daleviewhotel.com/about/",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Hotel in Simsa Manali | Discover Dale View",
      "description": "Get to know our hotel in Simsa Manali, set amid apple orchard surroundings with mountain vistas, spacious rooms and welcoming guest services.",
      "url": "https://daleviewhotel.com/about/",
      "image": "/assets/images/real/hotel_client_6.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Hotel in Simsa Manali | Discover Dale View",
      "description": "Get to know our hotel in Simsa Manali, set amid apple orchard surroundings with mountain vistas, spacious rooms and welcoming guest services.",
      "image": "/assets/images/real/hotel_client_6.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Discover our hotel in Simsa Manali on Kanyal Road. Learn about Dale View by Carlton Suites, its spacious rooms, apple orchard scenery and warm hospitality.",
        "url": "https://daleviewhotel.com/about.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Should I make the room bookings in advance or not?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can make advance room bookings to prevent any inconvenience during your move-in time, providing you with a comfortable stay experience."
            }
          },
          {
            "@type": "Question",
            "name": "Do you accept urgent room bookings or not?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we do provide urgent room bookings if you contact us directly on our provided numbers."
            }
          },
          {
            "@type": "Question",
            "name": "Can I get the free quote before booking the rooms in your hotel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can check the free room booking quote online, or contact us directly as well to get the free room quotes before making bookings."
            }
          },
          {
            "@type": "Question",
            "name": "What is the right time to contact your team members for room booking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can contact our team members between 10:00 am and 8:00 pm to get everything answered precisely regarding your specific doubt."
            }
          },
          {
            "@type": "Question",
            "name": "Are room heaters available in each room or not?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, room heaters are available; however, they might charge you separately in your overall booking cost."
            }
          },
          {
            "@type": "Question",
            "name": "How far is your hotel from Mall Road?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our hotel is 5.2 km away from Mall Road, requiring a 10-minute drive and eventually taking you to the breathtaking beauty of our Himalayan ranges and ridges."
            }
          }
        ]
      }
    ]
  },
  "/rooms": {
    "title": "Cheap Hotel Rooms in Manali | Mountain View Stays at Dale View",
    "description": "Explore hotel rooms in Manali at Dale View. Compare Superior, Apple Orchard View Premium and Deluxe rooms, each around 330 sq. ft. Enquire for rates and dates.",
    "keywords": "hotel rooms in Manali, mountain view rooms in Manali; apple orchard view rooms; deluxe rooms in Manali",
    "canonical": "https://daleviewhotel.com/rooms",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Hotel Rooms in Manali | Explore Dale View Suites",
      "description": "Compare hotel rooms in Manali at Dale View: Superior, Apple Orchard View Premium and Deluxe. See room features and request tariffs and availability.",
      "url": "https://daleviewhotel.com/rooms",
      "image": "/assets/images/room_superior.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Hotel Rooms in Manali | Explore Dale View Suites",
      "description": "Compare hotel rooms in Manali at Dale View: Superior, Apple Orchard View Premium and Deluxe. See room features and request tariffs and availability.",
      "image": "/assets/images/room_superior.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Explore hotel rooms in Manali at Dale View. Compare Superior, Apple Orchard View Premium and Deluxe rooms, each around 330 sq. ft. Enquire for rates and dates.",
        "url": "https://daleviewhotel.com/rooms.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How can I reserve the room?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Just by filling out the simple quotation on the website, including preferred dates and preferences, you can easily reserve your room."
            }
          },
          {
            "@type": "Question",
            "name": "Is it possible to cancel or modify the reservation online?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can easily cancel or modify the reservation, but it is not a priority on the spot."
            }
          },
          {
            "@type": "Question",
            "name": "What’s the cancellation policy of your hotel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our cancellation policy depends on the rate plan, booking platform or the travel agent you used to make the reservation."
            }
          },
          {
            "@type": "Question",
            "name": "Is there a need for a credit card to secure the reservation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not necessarily; other alternative payment methods can be accepted to secure the reservation."
            }
          },
          {
            "@type": "Question",
            "name": "What facilities are included in the rooms?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The facilities that are included in the room are free high-speed Wi-Fi, TV, a small refrigerator and a coffee maker; the rest depends on the room category you choose."
            }
          }
        ]
      }
    ]
  },
  "/dining": {
    "title": "Hill View Restaurant in Manali | Dining at Dale View",
    "description": "Explore the hill view restaurant in Manali at Dale View. Enjoy Himachali dishes, Jain and vegetarian options, 24-hour food service and gala dinner enquiries.",
    "keywords": "hill view restaurant in Manali, night gala dinner in Manali; hotel dining Manali; Jain food hotel Manali",
    "canonical": "https://daleviewhotel.com/dining",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Hill View Restaurant in Manali | Dale View Dining",
      "description": "Explore the hill view restaurant in Manali at Dale View, with mountain dining, regional flavours, vegetarian and Jain options, and gala evenings.",
      "url": "https://daleviewhotel.com/dining",
      "image": "/assets/images/real/hotel_client_15.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Hill View Restaurant in Manali | Dale View Dining",
      "description": "Explore the hill view restaurant in Manali at Dale View, with mountain dining, regional flavours, vegetarian and Jain options, and gala evenings.",
      "image": "/assets/images/real/hotel_client_15.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Explore the hill view restaurant in Manali at Dale View. Enjoy Himachali dishes, Jain and vegetarian options, 24-hour food service and gala dinner enquiries.",
        "url": "https://daleviewhotel.com/dining.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is a reservation required, or can you accommodate walk-in guests?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We can accommodate walk-in guests, but reservations are recommended."
            }
          },
          {
            "@type": "Question",
            "name": "What are your current operational hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our current operational hours are 24 hours a day, 7 days a week."
            }
          },
          {
            "@type": "Question",
            "name": "What makes the in-house hill view dining experience unique?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our hotel combines the journey with views of the surrounding hills. If you are joining us for a gala dinner, then the open-air terrace ensures nature is always a part of your dining experience."
            }
          },
          {
            "@type": "Question",
            "name": "What type of cuisine is served by you during the gala dinner?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "During the gala dinner, we offer Indian, continental and special Himachali dishes."
            }
          },
          {
            "@type": "Question",
            "name": "Do you have both vegetarian and non-vegetarian options on the menu?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we also have both vegetarian and non-vegetarian options on our menu."
            }
          }
        ]
      }
    ]
  },
  "/destination-wedding-manali": {
    "title": "Destination Wedding in Manali | Luxury Mountain Vows & Banquet",
    "description": "Plan a destination wedding in Manali at Dale View with mountain backdrops, 32 suites for up to 96 staying guests, dining and private celebrations. Enquire now.",
    "keywords": "destination wedding in manali, wedding venues manali, mountain wedding resort manali, wedding hotel in simsa manali, wedding lawn manali, luxury wedding suites manali",
    "canonical": "https://daleviewhotel.com/destination-wedding-manali",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Your Destination Wedding in Manali | Dale View",
      "description": "Plan a destination wedding in Manali with Himalayan views, wedding dining and 32 suites for your guests. Ask Dale View about dates and packages.",
      "url": "https://daleviewhotel.com/destination-wedding-manali",
      "image": "/assets/images/night_gala_luxury.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Your Destination Wedding in Manali | Dale View",
      "description": "Plan a destination wedding in Manali with Himalayan views, wedding dining and 32 suites for your guests. Ask Dale View about dates and packages.",
      "image": "/assets/images/night_gala_luxury.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "EventVenue",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Plan a destination wedding in Manali at Dale View with mountain backdrops, 32 suites for up to 96 staying guests, dining and private celebrations. Enquire now.",
        "url": "https://daleviewhotel.com/destination-wedding-manali.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "EventVenue",
        "name": "Hotel Dale View - Destination Wedding Venue Manali",
        "description": "Luxury destination wedding venue in Manali with 32 suites, 96 pax capacity, apple orchard views, and snow-capped Himalayan backdrops.",
        "url": "https://daleviewhotel.com/destination-wedding-manali.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        },
        "maximumAttendeeCapacity": 96
      }
    ]
  },
  "/corporate-booking": {
    "title": "Corporate Offsite & Group Booking in Manali | Hotel Dale View",
    "description": "Plan a corporate offsite in Manali at Dale View with 32 spacious suites, meeting setups, Wi-Fi, group dining and stays for up to 96 delegates. Request a quote.",
    "keywords": "corporate booking manali, corporate offsite manali, company retreat hotel manali, team outing hotel manali, conference hall manali, corporate events simsa manali",
    "canonical": "https://daleviewhotel.com/corporate-booking",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Corporate Offsite in Manali | Dale View Team Retreats",
      "description": "Plan a corporate offsite in Manali with scenic suites, meeting arrangements, group dining and evening activities. Request a tailored proposal.",
      "url": "https://daleviewhotel.com/corporate-booking",
      "image": "/assets/images/partnership_b2b.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Corporate Offsite in Manali | Dale View Team Retreats",
      "description": "Plan a corporate offsite in Manali with scenic suites, meeting arrangements, group dining and evening activities. Request a tailored proposal.",
      "image": "/assets/images/partnership_b2b.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Plan a corporate offsite in Manali at Dale View with 32 spacious suites, meeting setups, Wi-Fi, group dining and stays for up to 96 delegates. Request a quote.",
        "url": "https://daleviewhotel.com/corporate-booking.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  },
  "/college-booking": {
    "title": "College Trips, Student Tours & Youth Group Booking in Manali",
    "description": "Get college group booking in Manali at Dale View. Explore student stays for up to 96 guests, bus parking, group meal plans and DJ evenings. Request group rates.",
    "keywords": "college booking manali, college trip hotel manali, student group booking manali, industrial tour hotel manali, affordable group hotel manali, youth hostel manali",
    "canonical": "https://daleviewhotel.com/college-booking",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "College Group Booking in Manali | Dale View",
      "description": "Planning college group booking in Manali? Explore spacious rooms, coach parking, dining plans and group activities. Ask Dale View for student tariffs.",
      "url": "https://daleviewhotel.com/college-booking",
      "image": "/assets/images/gallery_mountain_snow.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "College Group Booking in Manali | Dale View",
      "description": "Planning college group booking in Manali? Explore spacious rooms, coach parking, dining plans and group activities. Ask Dale View for student tariffs.",
      "image": "/assets/images/gallery_mountain_snow.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Get college group booking in Manali at Dale View. Explore student stays for up to 96 guests, bus parking, group meal plans and DJ evenings. Request group rates.",
        "url": "https://daleviewhotel.com/college-booking.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  },
  "/special-day-booking": {
    "title": "Birthdays, Anniversaries & Private Galas Celebration in Manali",
    "description": "Plan a birthday celebration in Manali at Dale View with custom cakes, terrace bonfires and private dinner setups. Ask about anniversary and proposal packages.",
    "keywords": "special day booking manali, birthday celebration hotel manali, anniversary dinner in manali, candlelight dinner manali, private party venue manali, luxury romantic stay manali",
    "canonical": "https://daleviewhotel.com/special-day-booking",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Birthday Celebration in Manali | Dale View Events",
      "description": "Plan a birthday celebration in Manali with a custom cake, romantic dinner, floral decor or terrace bonfire. Enquire about packages at Dale View.",
      "url": "https://daleviewhotel.com/special-day-booking",
      "image": "/assets/images/banner_dining.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Birthday Celebration in Manali | Dale View Events",
      "description": "Plan a birthday celebration in Manali with a custom cake, romantic dinner, floral decor or terrace bonfire. Enquire about packages at Dale View.",
      "image": "/assets/images/banner_dining.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Plan a birthday celebration in Manali at Dale View with custom cakes, terrace bonfires and private dinner setups. Ask about anniversary and proposal packages.",
        "url": "https://daleviewhotel.com/special-day-booking.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  },
  "/b2b-groups": {
    "title": "B2B Hotel Rates in Manali for Travel Agents | Dale View",
    "description": "Request B2B hotel rates in Manali from Dale View. Get travel agent net rates, group room allotments, meal plans and booking support for up to 96 guests.",
    "keywords": "B2B hotel manali, travel agent rates manali, DMC manali group series, travel trade manali",
    "canonical": "https://daleviewhotel.com/b2b-groups",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "B2B Hotel Rates in Manali | Partner with Dale View",
      "description": "Request B2B hotel rates in Manali for travel agents, DMCs and planners. Explore room allotments, customized meal plans and group booking support.",
      "url": "https://daleviewhotel.com/b2b-groups",
      "image": "/assets/images/partnership_b2b.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "B2B Hotel Rates in Manali | Partner with Dale View",
      "description": "Request B2B hotel rates in Manali for travel agents, DMCs and planners. Explore room allotments, customized meal plans and group booking support.",
      "image": "/assets/images/partnership_b2b.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Request B2B hotel rates in Manali from Dale View. Get travel agent net rates, group room allotments, meal plans and booking support for up to 96 guests.",
        "url": "https://daleviewhotel.com/b2b-groups.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  },
  "/gallery": {
    "title": "Hotel Photos in Manali | Rooms & Views | Dale View",
    "description": "Browse hotel photos in Manali from Dale View, including spacious rooms, orchard views, mountain balconies, dining areas and property video tours. See your stay.",
    "keywords": "hotel dale view photos, dale view manali video tour, real hotel photos manali",
    "canonical": "https://daleviewhotel.com/gallery",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Hotel Photos in Manali | Dale View Gallery",
      "description": "Browse hotel photos in Manali featuring Dale View rooms, mountain scenery, orchard views, dining spaces and property video tours before booking.",
      "url": "https://daleviewhotel.com/gallery",
      "image": "/assets/images/real/hotel_client_6.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Hotel Photos in Manali | Dale View Gallery",
      "description": "Browse hotel photos in Manali featuring Dale View rooms, mountain scenery, orchard views, dining spaces and property video tours before booking.",
      "image": "/assets/images/real/hotel_client_6.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Browse hotel photos in Manali from Dale View, including spacious rooms, orchard views, mountain balconies, dining areas and property video tours. See your stay.",
        "url": "https://daleviewhotel.com/gallery.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  },
  "/contact": {
    "title": "Hotel Booking in Manali | Contact Dale View Hotel",
    "description": "For hotel booking in Manali, call Dale View on +91 62841 06536. Ask about room availability, tariffs, group reservations and directions to Kanyal Road.",
    "keywords": "Hotel Booking in Manali | Contact Dale View",
    "canonical": "https://daleviewhotel.com/contact",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Contact Hotel Dale View Manali | Location on Kanyal Road",
      "description": "For hotel booking in Manali, speak to our reservations team about room rates, group stays and directions to Dale View on Kanyal Road, Simsa Village.",
      "url": "https://daleviewhotel.com/contact",
      "image": "/assets/images/real/hotel_client_2.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Contact Hotel Dale View Manali | Location on Kanyal Road",
      "description": "For hotel booking in Manali, speak to our reservations team about room rates, group stays and directions to Dale View on Kanyal Road, Simsa Village.",
      "image": "/assets/images/real/hotel_client_2.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "For hotel booking in Manali, call Dale View on +91 62841 06536. Ask about room availability, tariffs, group reservations and directions to Kanyal Road.",
        "url": "https://daleviewhotel.com/contact.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  },
  "/blog": {
    "title": "Manali Travel Guide & Local Tips | Dale View Hotel",
    "description": "Read our Manali travel guide for tips on peaceful stays, Simsa Village, mountain scenery and local experiences. Plan your getaway with insights from Dale View.",
    "keywords": "manali travel blog, places to visit in manali, rohtang pass travel tips, best time to visit manali",
    "canonical": "https://daleviewhotel.com/blog",
    "robots": "index, follow",
    "openGraph": {
      "siteName": "Hotel Dale View by Carlton Suites",
      "title": "Manali Travel Guide | Local Tips by Dale View Hotel",
      "description": "Read our Manali travel guide for local insights, scenic places to stay and practical trip inspiration from the Dale View concierge team.",
      "url": "https://daleviewhotel.com/blog",
      "image": "/assets/images/gallery_apple_orchard.jpg",
      "locale": "en_IN"
    },
    "twitter": {
      "title": "Manali Travel Guide | Local Tips by Dale View Hotel",
      "description": "Read our Manali travel guide for local insights, scenic places to stay and practical trip inspiration from the Dale View concierge team.",
      "image": "/assets/images/gallery_apple_orchard.jpg"
    },
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "Hotel",
        "name": "Hotel Dale View by Carlton Suites",
        "description": "Read our Manali travel guide for tips on peaceful stays, Simsa Village, mountain scenery and local experiences. Plan your getaway with insights from Dale View.",
        "url": "https://daleviewhotel.com/blog.php",
        "telephone": "+916284106536",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "07 Mile, Kanyal Road, Simsa Village",
          "addressLocality": "Manali",
          "addressRegion": "Himachal Pradesh",
          "postalCode": "175131",
          "addressCountry": "IN"
        }
      }
    ]
  }
};

export function buildMetadata(routeKey: string): Metadata {
  const cfg = PAGE_SEO[routeKey] ?? PAGE_SEO['/'];
  return {
    title: cfg.title,
    description: cfg.description,
    keywords: cfg.keywords,
    alternates: {
      canonical: cfg.canonical,
    },
    openGraph: {
      siteName: cfg.openGraph.siteName,
      title: cfg.openGraph.title,
      description: cfg.openGraph.description,
      url: cfg.openGraph.url,
      type: 'website',
      locale: cfg.openGraph.locale,
      images: cfg.openGraph.image ? [{ url: cfg.openGraph.image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: cfg.twitter.title,
      description: cfg.twitter.description,
      images: cfg.twitter.image ? [cfg.twitter.image] : undefined,
    },
  };
}
