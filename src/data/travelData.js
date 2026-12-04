export const HERO_IMAGE =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Pangong_Tso_2.jpg/1280px-Pangong_Tso_2.jpg";
export const HERO_FALLBACK =
  "https://plus.unsplash.com/premium_photo-1661943546908-7f84a497f5e3?auto=format&fit=crop&w=1600&q=80";

export const AUTH_BG_IMAGE =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Sunset%40goa.jpg/1280px-Sunset%40goa.jpg";
export const AUTH_BG_FALLBACK =
  "https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?auto=format&fit=crop&w=1400&q=80";

export const ABOUT_IMAGE =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Kerala_backwater_scene.jpg/1280px-Kerala_backwater_scene.jpg";

export const DESTINATIONS = [
  {
    id: "goa",
    slug: "goa",
    name: "Goa",
    region: "West India",
    tagline: "Sun-kissed beaches, Portuguese heritage & vibrant coastal shacks",
    shortDescription:
      "Relax along golden Arabian Sea shores, explore historic forts, and savour authentic Konkani seafood.",
    fullDescription:
      "Goa blends laid-back tropical beaches with centuries-old Indo-Portuguese architecture. From the tranquil coves of Palolem and Agonda in the south to historic Basilica of Bom Jesus, Chapora Fort, and spice plantations inland, Goa offers the ideal coastal escape for families, couples, and friends.",
    bestTime: "November to February",
    startingPrice: 7999,
    highlights: [
      "Palolem & Baga Beaches",
      "Fort Aguada & Old Goa Churches",
      "Mandovi River Sunset Cruise",
      "Anjuna Flea Market & Spice Plantations",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Palolem_Beach%2C_south_Goa.jpg/1280px-Palolem_Beach%2C_south_Goa.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "manali",
    slug: "manali",
    name: "Manali",
    region: "North India",
    tagline: "Snow-dusted Himalayan valleys, cedar forests & alpine passes",
    shortDescription:
      "Experience misty pine trails, Solang Valley snow adventures, and cozy riverside cafes in Himachal.",
    fullDescription:
      "Set along the Beas River at 2,050 metres, Manali is a year-round mountain sanctuary framed by towering Dhauladhar and Pir Panjal peaks. Explore ancient wooden shrines like Hadimba Temple, drive through Atal Tunnel to Sissu, or enjoy paragliding and snow sports at Solang Valley.",
    bestTime: "March to June & October to February",
    startingPrice: 12999,
    highlights: [
      "Solang Valley & Atal Tunnel",
      "Hadimba Devi Temple & Old Manali",
      "Jogini Waterfall Trek",
      "Kullu River Rafting & Hot Springs at Vashisht",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Manali_view.jpg/1280px-Manali_view.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661878942694-6adaa2ce8175?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "kashmir",
    slug: "kashmir",
    name: "Kashmir",
    region: "North India",
    tagline: "Serene Dal Lake shikaras, Mughal gardens & alpine meadows",
    shortDescription:
      "Glide across mirror-still Dal Lake, stroll Gulmarg meadows, and witness Pahalgam's pine valleys.",
    fullDescription:
      "Celebrated as Paradise on Earth, the Kashmir Valley enchants visitors with cedar-framed lakes, terraced Mughal gardens, saffron fields, and snow-clad summits. Stay aboard a hand-carved cedar houseboat in Srinagar, ride the Gulmarg Gondola, and unwind beside the Lidder River in Pahalgam.",
    bestTime: "April to October & December to February",
    startingPrice: 18999,
    highlights: [
      "Dal Lake Shikara Ride & Houseboat Stay",
      "Gulmarg Gondola & Apharwat Peak",
      "Pahalgam Betaab & Aru Valleys",
      "Nishat Bagh & Shalimar Mughal Gardens",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Empty_shikara_on_Dal_Lake%2C_Srinagar%2C_India_2013-08-23_%28flickr_9967093983%29.jpg/1280px-Empty_shikara_on_Dal_Lake%2C_Srinagar%2C_India_2013-08-23_%28flickr_9967093983%29.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661943546908-7f84a497f5e3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "kerala",
    slug: "kerala",
    name: "Kerala",
    region: "South India",
    tagline: "Emerald backwaters, misty Munnar tea estates & coastal calm",
    shortDescription:
      "Cruise Alleppey's palm-lined canals on a traditional houseboat and wake up to Munnar tea hills.",
    fullDescription:
      "Known as God's Own Country, Kerala weaves together tranquil backwater lagoons, spice-scented Western Ghats hills, and heritage ports. Drift past coconut groves aboard a private kettuvallam houseboat in Alleppey, breathe in fresh tea aromas in Munnar, and explore Fort Kochi's historic waterfront.",
    bestTime: "September to March",
    startingPrice: 10999,
    highlights: [
      "Alleppey Private Houseboat Cruise",
      "Munnar Tea Gardens & Eravikulam",
      "Fort Kochi Chinese Fishing Nets",
      "Periyar Wildlife & Spice Plantations",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Kerala_backwater_scene.jpg/1280px-Kerala_backwater_scene.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1697729438401-fcb4ff66d9a8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "jaipur",
    slug: "jaipur",
    name: "Jaipur",
    region: "West India",
    tagline: "Royal Rajput palaces, sandstone forts & vibrant bazaars",
    shortDescription:
      "Step inside Amber Fort, photograph Hawa Mahal's pink lattice facade, and shop heritage crafts.",
    fullDescription:
      "Rajasthan's iconic Pink City is a living museum of Rajputana grandeur, astronomical marvels, and bustling artisan quarters. Ascend the ramparts of Amber Fort, marvel at Hawa Mahal and City Palace, explore Jantar Mantar, and enjoy traditional Rajasthani hospitality at sunset.",
    bestTime: "October to March",
    startingPrice: 6999,
    highlights: [
      "Hawa Mahal & City Palace Complex",
      "Amber Fort & Maota Lake",
      "Jantar Mantar UNESCO Observatory",
      "Nahargarh Fort Sunset & Johari Bazaar",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/20191218%2C_Hawa_Mahal_%28The_Palace_of_Winds%29_in_Jaipur%2C_1128_9119.jpg/1280px-20191218%2C_Hawa_Mahal_%28The_Palace_of_Winds%29_in_Jaipur%2C_1128_9119.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661963054563-ce928e477ff3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ladakh",
    slug: "ladakh",
    name: "Ladakh",
    region: "North India",
    tagline: "High-altitude azure lakes, mountain passes & ancient monasteries",
    shortDescription:
      "Journey across Khardung La to Nubra Valley's dunes and the shifting blues of Pangong Tso.",
    fullDescription:
      "A land of dramatic cold-desert plateaus and crisp mountain air, Ladakh offers one of the world's most unforgettable road journeys. Witness sunrise over Pangong Tso, ride double-humped camels in Nubra Valley, and find stillness inside centuries-old whitewashed monasteries like Thiksey and Diskit.",
    bestTime: "May to September",
    startingPrice: 22999,
    highlights: [
      "Pangong Tso High-Altitude Lake",
      "Nubra Valley & Hunder Sand Dunes",
      "Khardung La Mountain Pass",
      "Thiksey Monastery & Magnetic Hill",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Ladakh-Wild_Horses.jpg/1280px-Ladakh-Wild_Horses.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661962344178-19930ba15492?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "shimla",
    slug: "shimla",
    name: "Shimla",
    region: "North India",
    tagline: "Heritage ridge promenades, toy train vistas & deodar forests",
    shortDescription:
      "Stroll historic Mall Road, ride the UNESCO Kalka–Shimla toy train, and take in Kufri views.",
    fullDescription:
      "Once the summer capital of colonial India, Shimla perches gracefully along a forested Himalayan ridge. Enjoy brisk walks from The Ridge to Christ Church, take in sweeping mountain panoramas from Jakhoo Hill and Kufri, and experience old-world hill-station charm.",
    bestTime: "March to June & November to February",
    startingPrice: 8999,
    highlights: [
      "The Ridge & Christ Church",
      "Mall Road Heritage Walk",
      "Kufri Himalayan Nature Park",
      "Jakhoo Hill & Viceregal Lodge",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/The_Ridge%2C_Shimla%2C_Himachal_Pardesh%2C_India.JPG/1280px-The_Ridge%2C_Shimla%2C_Himachal_Pardesh%2C_India.JPG",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1697730487072-c7c29e113007?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "andaman",
    slug: "andaman",
    name: "Andaman and Nicobar Islands",
    region: "Islands",
    tagline: "Turquoise coral lagoons, white-sand coves & marine adventures",
    shortDescription:
      "Discover Asia's finest beaches at Havelock Island, snorkel vibrant reefs, and tour historic Port Blair.",
    fullDescription:
      "Floating in the emerald Bay of Bengal, the Andaman archipelago is a pristine paradise of coral reefs, lush tropical rainforests, and powder-soft white beaches. Walk the sunset shore of Radhanagar Beach on Swaraj Dweep (Havelock), explore Neil Island's natural rock bridge, and visit historic Cellular Jail.",
    bestTime: "October to May",
    startingPrice: 19999,
    highlights: [
      "Radhanagar Beach (Havelock Island)",
      "Elephant Beach Snorkeling & Coral Reefs",
      "Neil Island Natural Bridge",
      "Cellular Jail Light & Sound Show",
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Havelock_Island%2C_Radhanagar_Beach%2C_tropical_bliss%2C_Andaman_Islands.jpg/1280px-Havelock_Island%2C_Radhanagar_Beach%2C_tropical_bliss%2C_Andaman_Islands.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661962958462-9e52fda9954d?auto=format&fit=crop&w=1200&q=80",
  },
];

export const PACKAGES = [
  {
    id: "goa-coastal-escape",
    destination: "Goa",
    destinationSlug: "goa",
    name: "Goa Coastal Escape",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 7999,
    includes: ["Hotel", "Breakfast", "Sightseeing"],
    includesSummary: "Hotel, Breakfast, Sightseeing",
    rating: 4.8,
    reviewsCount: 312,
    shortDescription:
      "Unwind by golden sandy beaches, visit iconic forts and heritage churches, and enjoy a Mandovi sunset cruise.",
    fullDescription:
      "Designed for a refreshing coastal break, our 3-day Goa Coastal Escape pairs comfortable beachside accommodation with guided tours across North and South Goa. Enjoy unhurried mornings by the pool, curated heritage sightseeing, and vibrant evening sunsets along the Arabian Sea.",
    hotelInfo:
      "3-Star Beachfront Boutique Resort near Calangute / Palolem (Deluxe AC Room with balcony, Wi-Fi, and pool access).",
    foodDetails:
      "Daily buffet breakfast with continental & Goan specialties included; complimentary welcome drink on arrival.",
    transportDetails:
      "Private AC sedan/SUV airport or railway station transfers plus full-day AC sightseeing vehicle.",
    placesCovered: [
      "Fort Aguada",
      "Calangute & Baga Beach",
      "Basilica of Bom Jesus (Old Goa)",
      "Dona Paula & Miramar Beach",
      "Mandovi River Cruise",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Goa & Evening Beach Walk",
        detail: "Airport/station pickup, resort check-in, leisure evening at the beach and shack dining.",
      },
      {
        day: "Day 2",
        title: "North Goa Forts & Sunset Cruise",
        detail: "Breakfast followed by Fort Aguada, Sinquerim, Anjuna Beach, and an evening Mandovi River boat cruise.",
      },
      {
        day: "Day 3",
        title: "Old Goa Heritage & Departure",
        detail: "Visit Basilica of Bom Jesus, Se Cathedral, and Dona Paula before drop-off for your return journey.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Palolem_Beach%2C_south_Goa.jpg/1280px-Palolem_Beach%2C_south_Goa.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "manali-himalayan-retreat",
    destination: "Manali",
    destinationSlug: "manali",
    name: "Manali Himalayan Retreat",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 12999,
    includes: ["Hotel", "Meals", "Local Transport"],
    includesSummary: "Hotel, Meals, Local Transport",
    rating: 4.9,
    reviewsCount: 428,
    shortDescription:
      "Discover snow-capped Himalayan vistas, Solang Valley adventure zones, Atal Tunnel, and charming Old Manali.",
    fullDescription:
      "Breathe in crisp cedar-scented mountain air on this 5-day Manali Himalayan Retreat. Stay in a scenic mountain-view resort, savour wholesome Himachali and North Indian meals, and explore Solang Valley, Atal Tunnel, Hadimba Temple, and Kullu Valley with dedicated local transport.",
    hotelInfo:
      "4-Star Mountain View Resort near Mall Road / Log Huts Area (Valley-facing Deluxe Room with room heater).",
    foodDetails:
      "MAP Meal Plan included: Daily breakfast and freshly prepared buffet dinner at the resort.",
    transportDetails:
      "Private cab for all local Manali, Solang Valley, Atal Tunnel, and Kullu sightseeing excursions.",
    placesCovered: [
      "Hadimba Devi Temple",
      "Vashisht Hot Springs",
      "Solang Valley",
      "Atal Tunnel & Sissu",
      "Kullu Valley & Mall Road",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & Mall Road Leisure",
        detail: "Arrive in Manali, check in to your mountain resort, and explore Mall Road cafes in the evening.",
      },
      {
        day: "Day 2",
        title: "Manali Heritage & Old Town",
        detail: "Guided visits to Hadimba Temple, Manu Temple, Club House, and Vashisht thermal springs.",
      },
      {
        day: "Day 3",
        title: "Solang Valley & Atal Tunnel Excursion",
        detail: "Full day amidst snow peaks in Solang Valley and scenic drive through Atal Tunnel to Sissu.",
      },
      {
        day: "Day 4",
        title: "Kullu Valley & Naggar Castle",
        detail: "Explore Kullu shawl factories, riverside viewpoints, and historic Naggar Castle.",
      },
      {
        day: "Day 5",
        title: "Morning Tea & Departure",
        detail: "Breakfast overlooking the Beas valley followed by checkout and onward transfer.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Manali_view.jpg/1280px-Manali_view.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661878942694-6adaa2ce8175?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "kashmir-paradise-tour",
    destination: "Kashmir",
    destinationSlug: "kashmir",
    name: "Kashmir Paradise Valley Tour",
    duration: "6 Days / 5 Nights",
    days: 6,
    price: 18999,
    includes: ["Hotel", "Breakfast", "Sightseeing"],
    includesSummary: "Hotel, Breakfast, Sightseeing",
    rating: 4.9,
    reviewsCount: 289,
    shortDescription:
      "Experience Dal Lake shikara rides, Gulmarg's alpine meadows, Pahalgam pine valleys, and Mughal gardens.",
    fullDescription:
      "Immerse yourself in the timeless beauty of Kashmir across 6 curated days covering Srinagar, Gulmarg, Pahalgam, and Sonamarg. Enjoy a classic cedar houseboat night on Dal Lake, stroll terraced Mughal gardens, and take in snow-blanketed Himalayan panoramas.",
    hotelInfo:
      "1 Night Deluxe Cedar Houseboat on Dal Lake + 4 Nights 3-Star Premium Hotels in Srinagar & Pahalgam.",
    foodDetails:
      "Daily breakfast served fresh with traditional Kashmiri Kahwa welcome tea and seasonal fruits.",
    transportDetails:
      "Airport pick-up & drop-off plus private AC Innova/Sedan for all inter-city and valley transfers.",
    placesCovered: [
      "Dal Lake & Shikara Ride",
      "Nishat & Shalimar Mughal Gardens",
      "Gulmarg Gondola Base",
      "Pahalgam & Betaab Valley",
      "Sonamarg Thajiwas Glacier Viewpoint",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Srinagar Arrival & Dal Lake Shikara",
        detail: "Airport welcome, check-in to Dal Lake houseboat, and sunset shikara cruise.",
      },
      {
        day: "Day 2",
        title: "Srinagar Mughal Gardens",
        detail: "Explore Nishat Bagh, Shalimar Bagh, Chashme Shahi, and Shankaracharya Temple.",
      },
      {
        day: "Day 3",
        title: "Gulmarg Meadow Excursion",
        detail: "Day trip to Gulmarg's flower meadows and optional Gondola cable car ride.",
      },
      {
        day: "Day 4",
        title: "Transfer to Pahalgam",
        detail: "Drive via Pampore saffron fields and Avantipura ruins to Pahalgam along the Lidder River.",
      },
      {
        day: "Day 5",
        title: "Pahalgam Valleys & Return to Srinagar",
        detail: "Morning visit to Betaab Valley viewpoints before returning to Srinagar for shopping.",
      },
      {
        day: "Day 6",
        title: "Sonamarg Morning & Departure",
        detail: "Breakfast and airport drop-off with unforgettable Kashmir memories.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Empty_shikara_on_Dal_Lake%2C_Srinagar%2C_India_2013-08-23_%28flickr_9967093983%29.jpg/1280px-Empty_shikara_on_Dal_Lake%2C_Srinagar%2C_India_2013-08-23_%28flickr_9967093983%29.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661943546908-7f84a497f5e3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "kerala-backwaters-bliss",
    destination: "Kerala",
    destinationSlug: "kerala",
    name: "Kerala Backwaters & Houseboat Bliss",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 10999,
    includes: ["Hotel", "Houseboat Experience", "Breakfast"],
    includesSummary: "Hotel, Houseboat Experience, Breakfast",
    rating: 4.8,
    reviewsCount: 356,
    shortDescription:
      "Sail tranquil palm-fringed canals on a traditional houseboat and explore Munnar's rolling tea plantations.",
    fullDescription:
      "Discover the tranquil rhythm of Kerala in 4 restorative days combining Munnar's misty hills with an iconic overnight stay aboard an Alleppey kettuvallam houseboat. Watch village life glide past palm-lined canals and savour freshly cooked Malabar cuisine.",
    hotelInfo:
      "2 Nights Hill-View Tea Estate Resort in Munnar + 1 Night Private AC Deluxe Houseboat in Alleppey.",
    foodDetails:
      "Daily breakfast included; all freshly prepared Kerala meals (lunch, evening tea, dinner) served onboard the houseboat.",
    transportDetails:
      "Private AC vehicle from Kochi Airport/Ernakulam Junction covering Munnar, Alleppey, and Fort Kochi.",
    placesCovered: [
      "Munnar Tea Gardens & Mattupetty Dam",
      "Echo Point & Kundala Lake",
      "Alleppey Backwater Canals",
      "Vembanad Lake",
      "Fort Kochi Waterfront",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Kochi to Munnar Scenic Drive",
        detail: "Pickup from Kochi, stop at Cheeyappara Waterfalls, and check in amidst tea plantations.",
      },
      {
        day: "Day 2",
        title: "Munnar Sightseeing",
        detail: "Visit Tea Museum, Mattupetty Dam, Echo Point, and Eravikulam viewpoints.",
      },
      {
        day: "Day 3",
        title: "Alleppey Private Houseboat Stay",
        detail: "Drive to Alleppey, board your private kettuvallam at noon, and cruise serene backwaters.",
      },
      {
        day: "Day 4",
        title: "Fort Kochi & Departure",
        detail: "Disembark after breakfast, explore Fort Kochi's heritage streets, and transfer for departure.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Kerala_backwater_scene.jpg/1280px-Kerala_backwater_scene.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1697729438401-fcb4ff66d9a8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "jaipur-royal-heritage",
    destination: "Jaipur",
    destinationSlug: "jaipur",
    name: "Jaipur Royal Heritage Tour",
    duration: "3 Days / 2 Nights",
    days: 3,
    price: 6999,
    includes: ["Hotel", "City Tour", "Breakfast"],
    includesSummary: "Hotel, City Tour, Breakfast",
    rating: 4.7,
    reviewsCount: 245,
    shortDescription:
      "Explore majestic Amber Fort, Hawa Mahal, City Palace, and colourful Pink City heritage bazaars.",
    fullDescription:
      "Step into Rajasthan's regal legacy on a brisk 3-day Jaipur Royal Heritage Tour. From morning light on Hawa Mahal's rose sandstone facade to panoramic sunset views atop Nahargarh Fort, experience royal forts, UNESCO heritage sites, and vibrant craft markets.",
    hotelInfo:
      "3-Star Heritage Haveli Hotel in central Jaipur (Traditional Rajasthani courtyard decor with modern AC comforts).",
    foodDetails:
      "Daily buffet breakfast included; optional traditional Rajasthani thali dinner experience at Chokhi Dhani.",
    transportDetails:
      "Dedicated AC cab for railway/airport transfers and guided full-day Jaipur city sightseeing tours.",
    placesCovered: [
      "Amber Fort & Jal Mahal",
      "Hawa Mahal",
      "City Palace & Jantar Mantar",
      "Nahargarh Fort",
      "Albert Hall Museum & Johari Bazaar",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & Pink City Evening",
        detail: "Hotel check-in, visit Birla Mandir and Albert Hall Museum, followed by local bazaar walk.",
      },
      {
        day: "Day 2",
        title: "Royal Forts & Palaces Tour",
        detail: "Morning Amber Fort & Jal Mahal photo stop, afternoon City Palace, Jantar Mantar, and Hawa Mahal.",
      },
      {
        day: "Day 3",
        title: "Nahargarh Views & Departure",
        detail: "Morning visit to Nahargarh Fort, souvenir shopping, and onward transfer.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/20191218%2C_Hawa_Mahal_%28The_Palace_of_Winds%29_in_Jaipur%2C_1128_9119.jpg/1280px-20191218%2C_Hawa_Mahal_%28The_Palace_of_Winds%29_in_Jaipur%2C_1128_9119.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661963054563-ce928e477ff3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "ladakh-adventure-expedition",
    destination: "Ladakh",
    destinationSlug: "ladakh",
    name: "Ladakh High-Altitude Expedition",
    duration: "7 Days / 6 Nights",
    days: 7,
    price: 22999,
    includes: ["Hotel", "Transportation", "Sightseeing"],
    includesSummary: "Hotel, Transportation, Sightseeing",
    rating: 4.9,
    reviewsCount: 198,
    shortDescription:
      "Conquer Khardung La, camp beside Pangong Tso's sapphire waters, and explore Nubra Valley's dunes.",
    fullDescription:
      "Crafted with proper altitude acclimatization, our 7-day Ladakh Expedition takes you across some of the highest motorable passes on Earth. Witness ancient Buddhist monasteries, the shimmering expanse of Pangong Tso, and Bactrian camels amidst Nubra Valley's cold desert dunes.",
    hotelInfo:
      "4 Nights Boutique Hotels in Leh + 1 Night Deluxe Swiss Camp in Nubra Valley + 1 Night Lakeside Cottage near Pangong Tso.",
    foodDetails:
      "Daily breakfast and warm evening dinners included across Leh, Nubra, and Pangong camps.",
    transportDetails:
      "High-clearance SUV (Innova / Xylo) with experienced mountain driver, oxygen cylinder backup, and Inner Line Permits.",
    placesCovered: [
      "Leh Palace & Shanti Stupa",
      "Magnetic Hill & Sangam Confluence",
      "Khardung La Pass (17,582 ft)",
      "Nubra Valley & Diskit Monastery",
      "Pangong Tso Lake & Chang La",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Leh Arrival & Acclimatization",
        detail: "Airport pickup, full rest day to acclimatize, gentle evening walk to Leh Market.",
      },
      {
        day: "Day 2",
        title: "Sham Valley & Monasteries",
        detail: "Visit Hall of Fame, Magnetic Hill, Sangam Confluence, and Shanti Stupa.",
      },
      {
        day: "Day 3",
        title: "Leh to Nubra via Khardung La",
        detail: "Cross Khardung La Pass, visit Diskit Monastery, and experience Hunder sand dunes.",
      },
      {
        day: "Day 4",
        title: "Turtuk / Nubra Exploration",
        detail: "Explore scenic Shyok river valley villages and serene mountain landscapes.",
      },
      {
        day: "Day 5",
        title: "Nubra to Pangong Tso",
        detail: "Scenic Shyok river route arrival at Pangong Lake for sunset reflections.",
      },
      {
        day: "Day 6",
        title: "Pangong Sunrise & Return to Leh",
        detail: "Morning lakeside sunrise, drive over Chang La Pass, visit Thiksey Monastery.",
      },
      {
        day: "Day 7",
        title: "Leh Departure",
        detail: "Early breakfast and transfer to Leh Kushok Bakula Rimpochee Airport.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Ladakh-Wild_Horses.jpg/1280px-Ladakh-Wild_Horses.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661962344178-19930ba15492?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "shimla-colonial-hills",
    destination: "Shimla",
    destinationSlug: "shimla",
    name: "Shimla Queen of Hills Getaway",
    duration: "4 Days / 3 Nights",
    days: 4,
    price: 8999,
    includes: ["Hotel", "Breakfast", "Sightseeing"],
    includesSummary: "Hotel, Breakfast, Sightseeing",
    rating: 4.7,
    reviewsCount: 184,
    shortDescription:
      "Enjoy pine-lined ridge walks, Kufri panoramic viewpoints, and classic colonial heritage charm.",
    fullDescription:
      "Take a refreshing break in Himachal's classic hill station. Stroll along Shimla's iconic Ridge and Mall Road, hike or ride up to Jakhoo Temple, and spend a crisp mountain day in Kufri surrounded by deodar and oak forests.",
    hotelInfo:
      "3-Star Heritage Ridge Hotel with valley-view rooms, heating, and complimentary Wi-Fi.",
    foodDetails:
      "Daily hot breakfast buffet included with North Indian and Himachali favourites.",
    transportDetails:
      "Private AC cab transfers from Chandigarh/Kalka and all local Shimla & Kufri sightseeing.",
    placesCovered: [
      "The Ridge & Christ Church",
      "Mall Road & Scandal Point",
      "Kufri & Green Valley",
      "Jakhoo Temple",
      "Viceregal Lodge",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & Mall Road Evening",
        detail: "Check in and enjoy an evening promenade along Mall Road and The Ridge.",
      },
      {
        day: "Day 2",
        title: "Kufri & Green Valley Excursion",
        detail: "Visit Green Valley viewpoint, Kufri Himalayan Nature Park, and Mahasu Peak.",
      },
      {
        day: "Day 3",
        title: "Shimla Heritage & Jakhoo Hill",
        detail: "Tour Viceregal Lodge, Christ Church, Lakkar Bazaar, and Jakhoo Temple.",
      },
      {
        day: "Day 4",
        title: "Departure",
        detail: "Morning breakfast and scenic downhill transfer to Kalka or Chandigarh.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/The_Ridge%2C_Shimla%2C_Himachal_Pardesh%2C_India.JPG/1280px-The_Ridge%2C_Shimla%2C_Himachal_Pardesh%2C_India.JPG",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1697730487072-c7c29e113007?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "andaman-island-paradise",
    destination: "Andaman and Nicobar Islands",
    destinationSlug: "andaman",
    name: "Andaman Coral Island Paradise",
    duration: "5 Days / 4 Nights",
    days: 5,
    price: 19999,
    includes: ["Beach Resort", "Breakfast", "Ferry & Sightseeing"],
    includesSummary: "Beach Resort, Breakfast, Ferry & Sightseeing",
    rating: 4.9,
    reviewsCount: 221,
    shortDescription:
      "Swim in Radhanagar Beach's crystal waters, snorkel vibrant coral reefs, and cruise across emerald islands.",
    fullDescription:
      "Discover India's tropical island jewel across Port Blair, Havelock (Swaraj Dweep), and Neil Island. Travel comfortably by high-speed private ferries, relax at beachfront cottages, and experience world-class coral snorkeling.",
    hotelInfo:
      "2 Nights Port Blair Boutique Hotel + 2 Nights Havelock Island Beachfront Cottages.",
    foodDetails:
      "Daily breakfast included across all stays with fresh tropical fruit and coastal delicacies.",
    transportDetails:
      "Port Blair airport transfers, private AC cabs on all islands, and Makruzz/Nautika high-speed ferry tickets.",
    placesCovered: [
      "Cellular Jail & Corbyn's Cove",
      "Radhanagar Beach (Havelock)",
      "Elephant Beach Coral Reef",
      "Kalapathar Beach",
      "Ross Island Heritage",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Port Blair Arrival & Cellular Jail",
        detail: "Airport pickup, Corbyn's Cove Beach, and evening Light & Sound show at Cellular Jail.",
      },
      {
        day: "Day 2",
        title: "Ferry to Havelock & Radhanagar Beach",
        detail: "High-speed cruise to Swaraj Dweep and sunset at world-famous Radhanagar Beach.",
      },
      {
        day: "Day 3",
        title: "Elephant Beach Snorkeling",
        detail: "Boat ride to Elephant Beach for coral reef viewing and optional water sports.",
      },
      {
        day: "Day 4",
        title: "Kalapathar Sunrise & Return Ferry",
        detail: "Sunrise at Kalapathar Beach before afternoon ferry back to Port Blair.",
      },
      {
        day: "Day 5",
        title: "Island Souvenirs & Departure",
        detail: "Breakfast and airport drop-off in Port Blair.",
      },
    ],
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Havelock_Island%2C_Radhanagar_Beach%2C_tropical_bliss%2C_Andaman_Islands.jpg/1280px-Havelock_Island%2C_Radhanagar_Beach%2C_tropical_bliss%2C_Andaman_Islands.jpg",
    fallbackImage:
      "https://plus.unsplash.com/premium_photo-1661962958462-9e52fda9954d?auto=format&fit=crop&w=1200&q=80",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Aarav Kulkarni",
    location: "Pune",
    trip: "Kashmir Paradise Valley Tour",
    quote:
      "Everything from our Dal Lake houseboat check-in to the Pahalgam cab driver was punctual and transparent. Zero hidden costs.",
  },
  {
    id: 2,
    name: "Sneha Nair",
    location: "Bengaluru",
    trip: "Kerala Backwaters & Houseboat Bliss",
    quote:
      "Booking took less than five minutes and the Alleppey houseboat experience was peaceful, clean, and memorable for our entire family.",
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    location: "Mumbai",
    trip: "Ladakh High-Altitude Expedition",
    quote:
      "The itinerary gave us proper acclimatization in Leh before crossing Khardung La. Best travel planning we have experienced.",
  },
];
