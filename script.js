const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

// Comprehensive trip plans
const tripPlans = {
  Agra: {
    "1 day": "Early morning Taj Mahal visit, Agra Fort exploration, and evening at Mehtab Bagh for sunset views of Taj.",
    "3 days": "Day 1: Taj Mahal and Agra Fort. Day 2: Fatehpur Sikri and local markets. Day 3: Akbar's Tomb and Itimad-ud-Daulah.",
    "5 days": "Extended itinerary including Taj at sunrise/sunset, detailed fort tours, local food trails, and handicraft workshops.",
    "7 days": "Complete Agra experience plus day trips to Mathura-Vrindavan and Bharatpur Bird Sanctuary.",
    "10 days": "In-depth exploration including photography sessions, cooking classes, village tours, and multiple Taj visits.",
    "nearbyAttractions": ["Fatehpur Sikri", "Mathura", "Vrindavan", "Bharatpur Bird Sanctuary", "Bateshwar Temples"],
    "famousFor": ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mughal Architecture", "Marble crafts"]
  },
  Varanasi: {
    "1 day": "Morning boat ride on Ganges, evening Ganga Aarti at Dashashwamedh Ghat, explore old city lanes.",
    "3 days": "Day 1: Ghats and Aarti. Day 2: Temples and University. Day 3: Sarnath and evening boat ride.",
    "5 days": "Include music concerts, cooking classes, textile tours, and spiritual experiences.",
    "7 days": "Week-long spiritual journey with meditation sessions and cultural immersion.",
    "10 days": "Deep dive into Varanasi's culture, philosophy, and traditions.",
    "nearbyAttractions": ["Sarnath", "Ramnagar Fort", "Chunar Fort", "Vindhyachal"],
    "famousFor": ["Ghats", "Ganga Aarti", "Temples", "Silk Sarees", "Classical Music"]
  },
  Delhi: {
    "1 day": "Visit India Gate, Qutub Minar, and Humayun's Tomb. Evening at Connaught Place.",
    "3 days": "Day 1: Red Fort, Jama Masjid, Chandni Chowk. Day 2: Humayun's Tomb, Lotus Temple, Qutub Minar. Day 3: India Gate, Rashtrapati Bhavan, shopping.",
    "5 days": "Include Akshardham Temple, Lodhi Gardens, National Museum, Hauz Khas Village, and local food tours.",
    "7 days": "Extended stay with National Museum, Hauz Khas, Mehrauli Archaeological Park, and day trips.",
    "10 days": "Complete Delhi exploration including hidden gems, art galleries, and cultural workshops.",
    "nearbyAttractions": ["Sultanpur Bird Sanctuary", "Neemrana Fort", "Tijara Fort", "Surajkund"],
    "famousFor": ["Historical Monuments", "Street Food", "Shopping Markets", "Mughal Architecture"]
  },
  Rajasthan: {
    "1 day": "Visit Amber Fort and City Palace in Jaipur, evening at local bazaars.",
    "3 days": "Day 1: Jaipur's forts and palaces. Day 2: Pushkar temples and lake. Day 3: Ajmer Sharif and local crafts.",
    "5 days": "Extended tour including Udaipur, Jodhpur's blue city, and desert camping.",
    "7 days": "Complete Rajasthan golden triangle plus Udaipur and Jodhpur.",
    "10 days": "Royal Rajasthan experience including all major cities and desert safari.",
    "nearbyAttractions": ["Pushkar", "Ajmer", "Ranthambore", "Mount Abu", "Chittorgarh"],
    "famousFor": ["Palaces", "Forts", "Desert Safari", "Traditional Art", "Royal Heritage"]
  },
  Kerala: {
    "1 day": "Backwater cruise in Alleppey and Fort Kochi visit.",
    "3 days": "Day 1: Fort Kochi. Day 2: Alleppey houseboat. Day 3: Munnar tea gardens.",
    "5 days": "Include Thekkady wildlife, Varkala beach, and ayurvedic spa.",
    "7 days": "Week-long Kerala with Wayanad and Kovalam.",
    "10 days": "Complete Kerala including all major destinations.",
    "nearbyAttractions": ["Munnar", "Thekkady", "Wayanad", "Kovalam", "Varkala"],
    "famousFor": ["Backwaters", "Beaches", "Tea Gardens", "Ayurveda", "Wildlife"]
  },
  Goa: {
    "1 day": "North Goa beach hopping and water sports.",
    "3 days": "Day 1: North Goa. Day 2: South Goa. Day 3: Old Goa churches.",
    "5 days": "Include Dudhsagar Falls and spice plantations.",
    "7 days": "Week-long Goa with island trips and cooking classes.",
    "10 days": "Complete Goan culture and coastal experience.",
    "nearbyAttractions": ["Dudhsagar Falls", "Hampi", "Karwar", "Gokarna", "Malvan"],
    "famousFor": ["Beaches", "Nightlife", "Portuguese Heritage", "Water Sports", "Seafood"]
  },
  Kashmir: {
    "1 day": "Dal Lake and Mughal Gardens in Srinagar.",
    "3 days": "Day 1: Srinagar. Day 2: Gulmarg. Day 3: Pahalgam.",
    "5 days": "Include Sonamarg and traditional village stays.",
    "7 days": "Week-long Kashmir with Betaab Valley.",
    "10 days": "Complete Kashmir including remote locations.",
    "nearbyAttractions": ["Gulmarg", "Pahalgam", "Sonamarg", "Yusmarg", "Doodhpathri"],
    "famousFor": ["Dal Lake", "Mughal Gardens", "Skiing", "Houseboats", "Natural Beauty"]
  },
  Ladakh: {
    "1 day": "Leh Palace and Shanti Stupa visit.",
    "3 days": "Day 1: Leh acclimatization. Day 2: Pangong Lake. Day 3: Nubra Valley.",
    "5 days": "Include Khardung La, Thiksey Monastery, and Magnetic Hill.",
    "7 days": "Week-long Ladakh with Tso Moriri and monasteries.",
    "10 days": "Complete Ladakh including remote valleys and treks.",
    "nearbyAttractions": ["Pangong Lake", "Nubra Valley", "Tso Moriri", "Zanskar", "Hemis"],
    "famousFor": ["Monasteries", "High-altitude Lakes", "Mountain Passes", "Buddhist Culture"]
  },
  Northeast: {
    "1 day": "Explore Gangtok monasteries and MG Marg.",
    "3 days": "Day 1: Gangtok. Day 2: Nathula Pass. Day 3: Tsomgo Lake.",
    "5 days": "Include Darjeeling tea gardens and Kalimpong.",
    "7 days": "Extended tour with Kaziranga and Shillong.",
    "10 days": "Complete Northeast circuit including living root bridges.",
    "nearbyAttractions": ["Darjeeling", "Kalimpong", "Kaziranga", "Shillong", "Cherrapunji"],
    "famousFor": ["Monasteries", "Tea Gardens", "Living Root Bridges", "Wildlife", "Waterfalls"]
  },
  Gujarat: {
    "1 day": "Sabarmati Ashram and Adalaj Stepwell in Ahmedabad.",
    "3 days": "Day 1: Ahmedabad heritage. Day 2: Rann of Kutch. Day 3: Gir National Park.",
    "5 days": "Include Dwarka temples, Somnath, and tribal villages.",
    "7 days": "Week-long Gujarat exploration including Statue of Unity.",
    "10 days": "Complete Gujarat including all heritage sites and festivals.",
    "nearbyAttractions": ["Rann of Kutch", "Gir Forest", "Dwarka", "Somnath", "Statue of Unity"],
    "famousFor": ["White Desert", "Lions", "Heritage Sites", "Temples", "Traditional Crafts"]
  },
  Himachal: {
    "1 day": "Shimla Mall Road and Christ Church visit.",
    "3 days": "Day 1: Shimla sights. Day 2: Kufri adventure. Day 3: Manali start.",
    "5 days": "Include Manali, Rohtang Pass, and local villages.",
    "7 days": "Extended tour with Dharamshala and McLeodganj.",
    "10 days": "Complete Himachal including Spiti Valley circuit.",
    "nearbyAttractions": ["Manali", "Dharamshala", "Dalhousie", "Spiti Valley", "Kasol"],
    "famousFor": ["Hill Stations", "Adventure Sports", "Buddhist Culture", "Snow Sports", "Mountain Views"]
  },
  Uttarakhand: {
    "1 day": "Rishikesh temples and Ganga Aarti.",
    "3 days": "Day 1: Rishikesh. Day 2: Haridwar. Day 3: Mussoorie.",
    "5 days": "Include Nainital, Jim Corbett, and valley of flowers.",
    "7 days": "Week-long spiritual and adventure tour.",
    "10 days": "Complete Uttarakhand including Char Dham yatra.",
    "nearbyAttractions": ["Haridwar", "Mussoorie", "Nainital", "Valley of Flowers", "Kedarnath"],
    "famousFor": ["Spiritual Sites", "Adventure Sports", "Wildlife", "Hill Stations", "Pilgrimage"]
  },
  Maharashtra: {
    "1 day": "Gateway of India and Marine Drive in Mumbai.",
    "3 days": "Day 1: Mumbai highlights. Day 2: Elephanta Caves. Day 3: Pune visit.",
    "5 days": "Include Ajanta-Ellora caves and Nashik vineyards.",
    "7 days": "Week-long Maharashtra with Lonavala-Khandala.",
    "10 days": "Complete Maharashtrian culture and heritage tour.",
    "nearbyAttractions": ["Pune", "Lonavala", "Mahabaleshwar", "Nashik", "Shirdi"],
    "famousFor": ["Caves", "Beaches", "Hill Stations", "Vineyards", "Historical Forts"]
  },
  Tamil_Nadu: {
    "1 day": "Meenakshi Temple in Madurai.",
    "3 days": "Day 1: Madurai. Day 2: Rameshwaram. Day 3: Kanyakumari.",
    "5 days": "Include Ooty, Kodaikanal, and temple towns.",
    "7 days": "Week-long South Indian temple circuit.",
    "10 days": "Complete Tamil culture and heritage experience.",
    "nearbyAttractions": ["Rameshwaram", "Ooty", "Kodaikanal", "Thanjavur", "Mahabalipuram"],
    "famousFor": ["Temples", "Hill Stations", "Beaches", "Classical Dance", "Ancient Architecture"]
  },
  Karnataka: {
    "1 day": "Mysore Palace and Chamundi Hills exploration.",
    "3 days": "Day 1: Mysore sights. Day 2: Coorg coffee estates. Day 3: Kabini wildlife.",
    "5 days": "Include Hampi ruins, Badami caves, and Gokarna beaches.",
    "7 days": "Extended Karnataka tour with Bandipur National Park.",
    "10 days": "Complete South Indian heritage tour including all major sites.",
    "nearbyAttractions": ["Coorg", "Hampi", "Badami", "Gokarna", "Bandipur"],
    "famousFor": ["Mysore Palace", "Ancient Ruins", "Coffee Plantations", "Wildlife", "Beaches"]
  },
  Andhra_Pradesh: {
    "1 day": "Tirupati temple darshan.",
    "3 days": "Day 1: Tirupati. Day 2: Vizag beaches. Day 3: Araku Valley.",
    "5 days": "Include Srisailam and Nagarjuna Sagar.",
    "7 days": "Week-long AP exploring all major sites.",
    "10 days": "Complete Telugu culture and coastal experience.",
    "nearbyAttractions": ["Vizag", "Araku Valley", "Srisailam", "Nagarjuna Sagar", "Horsley Hills"],
    "famousFor": ["Temples", "Beaches", "Valleys", "Buddhist Sites", "Coastal Cuisine"]
  },
  Buddhist_Circuit: {
    "1 day": "Bodh Gaya temple complex visit.",
    "3 days": "Day 1: Bodh Gaya. Day 2: Rajgir. Day 3: Nalanda.",
    "5 days": "Include Sarnath and Kushinagar.",
    "7 days": "Week-long Buddhist pilgrimage tour.",
    "10 days": "Complete Buddhist circuit including all sites.",
    "nearbyAttractions": ["Rajgir", "Nalanda", "Sarnath", "Kushinagar", "Vaishali"],
    "famousFor": ["Buddhist Temples", "Meditation Centers", "Ancient Universities", "Spiritual Sites"]
  },
  Western_Ghats: {
    "1 day": "Coorg coffee estates and waterfalls.",
    "3 days": "Day 1: Coorg. Day 2: Chikmagalur. Day 3: Kudremukh.",
    "5 days": "Include Wayanad and Silent Valley.",
    "7 days": "Week-long Western Ghats biodiversity tour.",
    "10 days": "Complete Western Ghats including all major spots.",
    "nearbyAttractions": ["Chikmagalur", "Wayanad", "Munnar", "Kudremukh", "Silent Valley"],
    "famousFor": ["Coffee Plantations", "Wildlife", "Trekking", "Waterfalls", "Biodiversity"]
  },
  Madhya_Pradesh: {
    "1 day": "Khajuraho temples exploration.",
    "3 days": "Day 1: Khajuraho. Day 2: Orchha. Day 3: Sanchi Stupa.",
    "5 days": "Include Bandhavgarh tiger safari and Pachmarhi.",
    "7 days": "Week-long MP with Kanha National Park.",
    "10 days": "Complete central India wildlife and heritage tour.",
    "nearbyAttractions": ["Orchha", "Sanchi", "Bandhavgarh", "Kanha", "Pachmarhi"],
    "famousFor": ["Temples", "Tigers", "Buddhist Sites", "Wildlife", "Hill Stations"]
  },
  Hyderabad: {
    "1 day": [
      "Start with iconic Charminar and surrounding bazaars",
      "Visit Mecca Masjid",
      "Explore Laad Bazaar for bangles and pearls",
      "Evening at Hussain Sagar Lake",
      "Dinner at Paradise for famous Hyderabadi Biryani"
    ],
    "3 days": [
      "Day 1: Charminar, Mecca Masjid, Laad Bazaar, Evening at Hussain Sagar",
      "Day 2: Golconda Fort, Qutub Shahi Tombs, Sunset at Taramati Baradari",
      "Day 3: Ramoji Film City full day tour, Evening at Necklace Road"
    ],
    "5 days": [
      "Day 1: Charminar, Mecca Masjid, Laad Bazaar shopping",
      "Day 2: Golconda Fort, Qutub Shahi Tombs",
      "Day 3: Ramoji Film City full day tour",
      "Day 4: Salar Jung Museum, Birla Mandir, Birla Science Museum",
      "Day 5: NTR Gardens, Lumbini Park, Evening boat ride at Hussain Sagar"
    ],
    "7 days": [
      "Day 1: Charminar area exploration and shopping",
      "Day 2: Golconda Fort and Qutub Shahi Tombs",
      "Day 3: Ramoji Film City tour",
      "Day 4: Museums tour - Salar Jung Museum, Nizam's Museum",
      "Day 5: Spiritual tour - Birla Mandir, Mecca Masjid, Spanish Mosque",
      "Day 6: Modern Hyderabad - Hitec City, Inorbit Mall, Durgam Cheruvu",
      "Day 7: Relaxation at Hussain Sagar, shopping at Begum Bazaar"
    ],
    "10 days": [
      "Day 1: Charminar and surrounding markets",
      "Day 2: Golconda Fort exploration",
      "Day 3: Qutub Shahi Tombs and heritage sites",
      "Day 4: Ramoji Film City tour",
      "Day 5: Museums and cultural centers",
      "Day 6: Religious places tour",
      "Day 7: Modern Hyderabad exploration",
      "Day 8: Day trip to Warangal",
      "Day 9: Shopping at various markets",
      "Day 10: Food tour and relaxation"
    ],
    "famousPlaces": [
      "Charminar - The iconic symbol of Hyderabad",
      "Golconda Fort - Historic fortress and light show",
      "Ramoji Film City - World's largest film studio complex",
      "Hussain Sagar Lake - Heart-shaped lake with Buddha statue",
      "Birla Mandir - Beautiful marble temple",
      "Salar Jung Museum - One of India's largest museums",
      "Qutub Shahi Tombs - Royal necropolis",
      "Mecca Masjid - One of world's largest mosques",
      "Laad Bazaar - Famous for bangles and pearls",
      "Falaknuma Palace - Luxury palace hotel"
    ],
    "specialties": [
      "Hyderabadi Biryani",
      "Pearl Market",
      "Irani Chai",
      "Haleem (during Ramzan)",
      "Bangles of Laad Bazaar",
      "Zafrani Chai",
      "Osmania Biscuits",
      "Bidri Crafts"
    ],
    "nearbyAttractions": [
      "Warangal Fort",
      "Nagarjuna Sagar Dam",
      "Pochampally Village",
      "Bhongir Fort",
      "Anantagiri Hills"
    ],
    "famousFor": [
      "Hyderabadi Cuisine",
      "Pearl Trade",
      "Historical Monuments",
      "IT Hub",
      "Film Industry"
    ]
  }
};

// Location-specific budget configuration
const locationBudgets = {
  Agra: {
    budget: {
      "1 day": 2500, "3 days": 6000, "5 days": 9000, "7 days": 13000, "10 days": 20000
    },
    standard: {
      "1 day": 4000, "3 days": 10000, "5 days": 15000, "7 days": 22000, "10 days": 30000
    },
    luxury: {
      "1 day": 8000, "3 days": 18000, "5 days": 28000, "7 days": 40000, "10 days": 60000
    },
    seasonalNotes: {
      summer: "Summer offers better rates, early morning Taj visits recommended",
      monsoon: "Beautiful views but occasional rain might affect photography",
      winter: "Peak season, advance booking recommended"
    }
  },
  Varanasi: {
    budget: {
      "1 day": 2000, "3 days": 5000, "5 days": 8000, "7 days": 12000, "10 days": 18000
    },
    standard: {
      "1 day": 3500, "3 days": 8000, "5 days": 12000, "7 days": 18000, "10 days": 25000
    },
    luxury: {
      "1 day": 6000, "3 days": 15000, "5 days": 22000, "7 days": 32000, "10 days": 45000
    },
    seasonalNotes: {
      summer: "Early morning/evening activities recommended",
      monsoon: "Ganga Aarti continues in covered areas",
      winter: "Perfect weather for ghats exploration"
    }
  },
  Delhi: {
    budget: {
      "1 day": 2500, "3 days": 6000, "5 days": 9500, "7 days": 14000, "10 days": 20000
    },
    standard: {
      "1 day": 4000, "3 days": 10000, "5 days": 16000, "7 days": 23000, "10 days": 32000
    },
    luxury: {
      "1 day": 8000, "3 days": 20000, "5 days": 30000, "7 days": 42000, "10 days": 60000
    },
    seasonalNotes: {
      summer: "Early morning visits to monuments recommended",
      monsoon: "Indoor attractions and shopping are ideal",
      winter: "Perfect weather for outdoor sightseeing"
    }
  },
  Himachal: {
    budget: {
      "1 day": 2000, "3 days": 5500, "5 days": 9000, "7 days": 13000, "10 days": 19000
    },
    standard: {
      "1 day": 3500, "3 days": 9000, "5 days": 15000, "7 days": 21000, "10 days": 30000
    },
    luxury: {
      "1 day": 7000, "3 days": 18000, "5 days": 28000, "7 days": 38000, "10 days": 55000
    },
    seasonalNotes: {
      summer: "Peak season, advance booking essential",
      monsoon: "Some roads might be affected, check weather",
      winter: "Snow activities available, winter gear needed"
    }
  },
  Uttarakhand: {
    budget: {
      "1 day": 2000, "3 days": 5500, "5 days": 9000, "7 days": 13000, "10 days": 19000
    },
    standard: {
      "1 day": 3500, "3 days": 9000, "5 days": 15000, "7 days": 21000, "10 days": 30000
    },
    luxury: {
      "1 day": 7000, "3 days": 18000, "5 days": 28000, "7 days": 38000, "10 days": 55000
    },
    seasonalNotes: {
      summer: "Perfect for trekking and camping",
      monsoon: "Char Dham Yatra might be affected",
      winter: "Snow views, winter sports available"
    }
  },
  Maharashtra: {
    budget: {
      "1 day": 2500, "3 days": 6000, "5 days": 9500, "7 days": 14000, "10 days": 20000
    },
    standard: {
      "1 day": 4000, "3 days": 10000, "5 days": 16000, "7 days": 23000, "10 days": 32000
    },
    luxury: {
      "1 day": 8000, "3 days": 20000, "5 days": 30000, "7 days": 42000, "10 days": 60000
    },
    seasonalNotes: {
      summer: "Hill stations are popular",
      monsoon: "Waterfalls and greenery at their best",
      winter: "Perfect for beach and city tours"
    }
  },
  Tamil_Nadu: {
    budget: {
      "1 day": 2000, "3 days": 5500, "5 days": 9000, "7 days": 13000, "10 days": 19000
    },
    standard: {
      "1 day": 3500, "3 days": 9000, "5 days": 15000, "7 days": 21000, "10 days": 30000
    },
    luxury: {
      "1 day": 7000, "3 days": 18000, "5 days": 28000, "7 days": 38000, "10 days": 55000
    },
    seasonalNotes: {
      summer: "Early morning temple visits recommended",
      monsoon: "Less crowded, good for cultural tours",
      winter: "Festival season, advance booking needed"
    }
  },
  Karnataka: {
    budget: {
      "1 day": 2200, "3 days": 5800, "5 days": 9200, "7 days": 13500, "10 days": 19500
    },
    standard: {
      "1 day": 3800, "3 days": 9500, "5 days": 15500, "7 days": 22000, "10 days": 31000
    },
    luxury: {
      "1 day": 7500, "3 days": 19000, "5 days": 29000, "7 days": 40000, "10 days": 58000
    },
    seasonalNotes: {
      summer: "Hill stations provide relief from heat",
      monsoon: "Coorg and Western Ghats are beautiful",
      winter: "Perfect for heritage site visits"
    }
  },
  Andhra_Pradesh: {
    budget: {
      "1 day": 2000, "3 days": 5500, "5 days": 9000, "7 days": 13000, "10 days": 19000
    },
    standard: {
      "1 day": 3500, "3 days": 9000, "5 days": 15000, "7 days": 21000, "10 days": 30000
    },
    luxury: {
      "1 day": 7000, "3 days": 18000, "5 days": 28000, "7 days": 38000, "10 days": 55000
    },
    seasonalNotes: {
      summer: "Early morning temple visits advised",
      monsoon: "Pleasant weather for sightseeing",
      winter: "Best time for beach activities"
    }
  },
  Buddhist_Circuit: {
    budget: {
      "1 day": 2200, "3 days": 5800, "5 days": 9200, "7 days": 13500, "10 days": 19500
    },
    standard: {
      "1 day": 3800, "3 days": 9500, "5 days": 15500, "7 days": 22000, "10 days": 31000
    },
    luxury: {
      "1 day": 7500, "3 days": 19000, "5 days": 29000, "7 days": 40000, "10 days": 58000
    },
    seasonalNotes: {
      summer: "Less crowded, early morning visits best",
      monsoon: "Green landscapes, occasional rain",
      winter: "Peak pilgrim season, book in advance"
    }
  },
  Western_Ghats: {
    budget: {
      "1 day": 2000, "3 days": 5500, "5 days": 9000, "7 days": 13000, "10 days": 19000
    },
    standard: {
      "1 day": 3500, "3 days": 9000, "5 days": 15000, "7 days": 21000, "10 days": 30000
    },
    luxury: {
      "1 day": 7000, "3 days": 18000, "5 days": 28000, "7 days": 38000, "10 days": 55000
    },
    seasonalNotes: {
      summer: "Ideal for wildlife spotting",
      monsoon: "Waterfalls and treks are spectacular",
      winter: "Perfect weather for outdoor activities"
    }
  },
  Madhya_Pradesh: {
    budget: {
      "1 day": 2200, "3 days": 5800, "5 days": 9200, "7 days": 13500, "10 days": 19500
    },
    standard: {
      "1 day": 3800, "3 days": 9500, "5 days": 15500, "7 days": 22000, "10 days": 31000
    },
    luxury: {
      "1 day": 7500, "3 days": 19000, "5 days": 29000, "7 days": 40000, "10 days": 58000
    },
    seasonalNotes: {
      summer: "Wildlife safaris in early morning",
      monsoon: "Waterfalls and temples are beautiful",
      winter: "Perfect for temple and fort visits"
    }
  },
  Gujarat: {
    budget: {
      "1 day": 2200, "3 days": 5800, "5 days": 9200, "7 days": 13500, "10 days": 19500
    },
    standard: {
      "1 day": 3800, "3 days": 9500, "5 days": 15500, "7 days": 22000, "10 days": 31000
    },
    luxury: {
      "1 day": 7500, "3 days": 19000, "5 days": 29000, "7 days": 40000, "10 days": 58000
    },
    seasonalNotes: {
      summer: "Rann of Kutch has special rates",
      monsoon: "Green Gir Forest, limited desert access",
      winter: "Rann Utsav season, book well in advance"
    }
  },
  Northeast: {
    budget: {
      "1 day": 2500, "3 days": 6500, "5 days": 10000, "7 days": 15000, "10 days": 22000
    },
    standard: {
      "1 day": 4000, "3 days": 11000, "5 days": 17000, "7 days": 24000, "10 days": 35000
    },
    luxury: {
      "1 day": 8000, "3 days": 22000, "5 days": 32000, "7 days": 45000, "10 days": 65000
    },
    seasonalNotes: {
      summer: "Perfect for trekking and camping",
      monsoon: "Living root bridges are spectacular",
      winter: "Clear views of Kanchenjunga"
    }
  },
  Hyderabad: {
    budget: {
      "1 day": 2000,
      "3 days": 5500,
      "5 days": 9000,
      "7 days": 13000,
      "10 days": 19000
    },
    standard: {
      "1 day": 3500,
      "3 days": 9000,
      "5 days": 15000,
      "7 days": 21000,
      "10 days": 30000
    },
    luxury: {
      "1 day": 7000,
      "3 days": 18000,
      "5 days": 28000,
      "7 days": 38000,
      "10 days": 55000
    },
    seasonalNotes: {
      summer: "Early morning sightseeing recommended, evening Golconda light show is perfect",
      monsoon: "Pleasant weather for sightseeing, some heritage walks might be affected",
      winter: "Perfect season for outdoor activities and historical monuments"
    },
    packageIncludes: {
      budget: [
        "3-star hotel accommodation",
        "Breakfast",
        "Local transport for sightseeing",
        "Entry tickets to main monuments",
        "Local guide"
      ],
      standard: [
        "4-star hotel accommodation",
        "Breakfast and dinner",
        "AC vehicle for sightseeing",
        "Entry tickets to all monuments",
        "Professional guide",
        "Evening cultural show"
      ],
      luxury: [
        "5-star hotel accommodation",
        "All meals included",
        "Luxury car with driver",
        "Skip-line monument entries",
        "Professional guide",
        "Cultural show with dinner",
        "Spa session",
        "Heritage walk tour"
      ]
    }
  }
};

// Budget and group size configuration
const budgetConfig = {
  groupSizeMultipliers: {
    "1-2": 1,
    "3-5": 0.9,
    "6-8": 0.85,
    "9-10": 0.8
  }
};

// Function to calculate budget based on group size
function calculateGroupBudget(baseBudget, groupSize) {
  let multiplier = 1;
  if (groupSize <= 2) multiplier = budgetConfig.groupSizeMultipliers["1-2"];
  else if (groupSize <= 5) multiplier = budgetConfig.groupSizeMultipliers["3-5"];
  else if (groupSize <= 8) multiplier = budgetConfig.groupSizeMultipliers["6-8"];
  else multiplier = budgetConfig.groupSizeMultipliers["9-10"];
  
  return Math.round(baseBudget * groupSize * multiplier);
}

// Function to get budget details with user budget consideration
function getBudgetDetails(destination, duration, groupSize, userBudget = null) {
  const budgetInfo = locationBudgets[destination];
  const durationKey = duration + " days";
  const budgetPerPerson = calculateGroupBudget(budgetInfo.budget[durationKey], groupSize);
  const standardPerPerson = calculateGroupBudget(budgetInfo.standard[durationKey], groupSize);
  const luxuryPerPerson = calculateGroupBudget(budgetInfo.luxury[durationKey], groupSize);

  // Calculate total costs for comparison
  const totalBudget = budgetPerPerson * groupSize;
  const totalStandard = standardPerPerson * groupSize;
  const totalLuxury = luxuryPerPerson * groupSize;

  let budgetRecommendation = "";
  if (userBudget) {
    const perPersonBudget = userBudget / groupSize;
    if (perPersonBudget >= luxuryPerPerson) {
      budgetRecommendation = "Based on your budget, you can comfortably opt for our Luxury package with premium experiences!";
    } else if (perPersonBudget >= standardPerPerson) {
      const upgradeAmount = (luxuryPerPerson - perPersonBudget) * groupSize;
      budgetRecommendation = `Your budget fits our Standard package perfectly! For ₹${upgradeAmount} more, you could upgrade to Luxury.`;
    } else if (perPersonBudget >= budgetPerPerson) {
      const upgradeAmount = (standardPerPerson - perPersonBudget) * groupSize;
      budgetRecommendation = `Your budget matches our Budget-Friendly package! For ₹${upgradeAmount} more, you could upgrade to Standard.`;
    } else {
      const shortfall = (budgetPerPerson - perPersonBudget) * groupSize;
      budgetRecommendation = `Your budget is ₹${shortfall} short of our Budget-Friendly package. Consider:\n` +
        "- Reducing the duration of stay\n" +
        "- Traveling during off-season\n" +
        "- Looking for group deals\n" +
        "- Exploring nearby destinations";
    }
  }

  return {
    budget: budgetPerPerson,
    standard: standardPerPerson,
    luxury: luxuryPerPerson,
    seasonalNote: budgetInfo.seasonalNotes[getCurrentSeason()],
    budgetRecommendation,
    includes: [
      `${duration}-day accommodation in ${destination}`,
      "All breakfasts and dinners",
      "Local sightseeing transfers",
      "English speaking guide",
      "Monument entrance fees",
      "All applicable taxes"
    ],
    excludes: [
      "Airfare/Train tickets",
      "Lunch",
      "Personal expenses",
      "Camera fees",
      "Optional activities",
      "Tips and gratuities"
    ],
    moneyTips: generateMoneyTips(destination, userBudget, budgetPerPerson)
  };
}

// Function to generate personalized money-saving tips
function generateMoneyTips(destination, userBudget, minBudget) {
  const season = getCurrentSeason();
  const tips = [
    `Best time to visit ${destination}: ${season === "winter" ? "Now!" : "Winter season"}`,
    "Book accommodations in advance for better rates",
    "Consider package deals for attractions",
    "Use local transport for authentic experience"
  ];

  // Add budget-specific tips
  if (userBudget) {
    if (userBudget < minBudget) {
      tips.push(
        "Look for off-season discounts and promotions",
        "Consider homestays instead of hotels",
        "Join group tours to share costs",
        "Book transport tickets in advance"
      );
    }
  }

  // Add seasonal tips
  if (season === "summer") {
    tips.push("Look for summer special discounts");
  } else if (season === "monsoon") {
    tips.push("Many hotels offer monsoon packages");
  } else {
    tips.push("Book well in advance for winter season");
  }

  return tips;
}

// Function to get budget details
function getBudgetDetails(destination, duration, groupSize) {
  const budgetInfo = locationBudgets[destination];
  const durationKey = duration + " days";
  const budgetPerPerson = calculateGroupBudget(budgetInfo.budget[durationKey], groupSize);
  const standardPerPerson = calculateGroupBudget(budgetInfo.standard[durationKey], groupSize);
  const luxuryPerPerson = calculateGroupBudget(budgetInfo.luxury[durationKey], groupSize);

  return {
    budget: budgetPerPerson,
    standard: standardPerPerson,
    luxury: luxuryPerPerson,
    includes: ["Hotel stay", "Entry tickets", "Local transport", "Meals"],
    excludes: ["Shopping", "Optional activities", "Personal expenses"]
  };
}

// Function to append messages
function addMessage(text, sender) {
  const message = document.createElement("div");
  message.className = `message ${sender}`;
  message.innerText = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight; // Scroll to the bottom
}

// Function to get nearby attractions based on duration
function getNearbyAttractionsSuggestion(destination, duration) {
  const attractions = tripPlans[destination].nearbyAttractions;
  const famousFor = tripPlans[destination].famousFor;
  
  if (duration <= 3) {
    return `\n\nFamous for: ${famousFor.slice(0, 3).join(", ")}. ${destination} is best known for these attractions!`;
  } else if (duration <= 7) {
    return `\n\nFamous for: ${famousFor.join(", ")}.\nNearby attractions you can explore: ${attractions.slice(0, 3).join(", ")}.`;
  } else {
    return `\n\nFamous for: ${famousFor.join(", ")}.\nRecommended nearby attractions: ${attractions.join(", ")}. Perfect for a ${duration}-day comprehensive trip!`;
  }
}

// Function to get detailed itinerary with famous places
function getDetailedItinerary(destination, duration, groupSize) {
  const durationKey = duration + " days";
  const famousPlaces = tripPlans[destination].famousFor;
  const nearbyPlaces = tripPlans[destination].nearbyAttractions;
  
  let itinerary = `${duration}-DAY ${destination.toUpperCase()} TRIP PLAN FOR ${groupSize} PERSON(S)\n\n`;
  itinerary += "🎯 MUST-VISIT PLACES:\n";
  itinerary += famousPlaces.map(place => `- ${place}`).join("\n");
  
  itinerary += "\n\n📍 DAILY ITINERARY:\n";
  itinerary += tripPlans[destination][durationKey];
  
  if (duration >= 3) {
    itinerary += "\n\n🌟 RECOMMENDED NEARBY ATTRACTIONS:\n";
    itinerary += nearbyPlaces.map(place => `- ${place}`).join("\n");
  }
  
  return itinerary;
}

// Function to get detailed budget breakdown
function getDetailedBudget(destination, duration, groupSize) {
  const budgetDetails = getBudgetDetails(destination, duration, groupSize);
  const numPeople = parseInt(groupSize);
  
  let budgetBreakdown = "\n\n💰 BUDGET BREAKDOWN (per person):\n\n";
  
  // Budget category details
  const categories = [
    { name: "Budget", amount: budgetDetails.budget, includes: ["Basic hotels", "Local transport", "Regular meals"] },
    { name: "Standard", amount: budgetDetails.standard, includes: ["3-star hotels", "AC transport", "Good restaurants"] },
    { name: "Luxury", amount: budgetDetails.luxury, includes: ["4/5-star hotels", "Private transport", "Premium dining"] }
  ];
  
  categories.forEach(category => {
    budgetBreakdown += `${category.name} Package: ₹${category.amount}\n`;
    budgetBreakdown += `Includes:\n${category.includes.map(item => `- ${item}`).join("\n")}\n\n`;
  });
  
  // Group discount
  if (numPeople > 2) {
    const discount = Math.round((1 - budgetConfig.groupSizeMultipliers[
      numPeople <= 5 ? "3-5" : numPeople <= 8 ? "6-8" : "9-10"
    ]) * 100);
    budgetBreakdown += `\n🎉 GROUP DISCOUNT: ${discount}% off for group of ${numPeople}!`;
  }
  
  // General inclusions and exclusions
  budgetBreakdown += "\n\n✅ Package Includes:\n";
  budgetBreakdown += budgetDetails.includes.map(item => `- ${item}`).join("\n");
  
  budgetBreakdown += "\n\n❌ Package Excludes:\n";
  budgetBreakdown += budgetDetails.excludes.map(item => `- ${item}`).join("\n");
  
  return budgetBreakdown;
}

// Enhanced handleBotResponse function
function handleBotResponse(userText) {
  let response = "Sorry, I didn't understand that. Please specify a destination, duration (1-10 days), and group size (1-10 people).";

  const words = userText.toLowerCase().split(" ");
  const destination = Object.keys(tripPlans).find((place) =>
    words.includes(place.toLowerCase())
  );
  const duration = words.find((word) => ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].includes(word));
  const groupSize = words.find((word) => {
    const num = parseInt(word);
    return num >= 1 && num <= 10 && (words.includes("people") || words.includes("person") || words.includes("members"));
  });

  if (destination && duration) {
    const availableDurations = [1, 3, 5, 7, 10];
    let suggestedDuration = duration;
    
    if (!["1", "3", "5", "7", "10"].includes(duration)) {
      const durationNum = parseInt(duration);
      suggestedDuration = availableDurations.reduce((prev, curr) => 
        Math.abs(curr - durationNum) < Math.abs(prev - durationNum) ? curr : prev
      );
      response = `Note: I've adjusted your ${duration}-day plan to a ${suggestedDuration}-day itinerary for better planning.\n\n`;
    } else {
      response = "";
    }

    const numPeople = groupSize ? parseInt(groupSize) : 1;
    
    // Get detailed itinerary with famous places
    response += getDetailedItinerary(destination, suggestedDuration, numPeople);
    
    // Get detailed budget breakdown
    response += getDetailedBudget(destination, suggestedDuration, numPeople);
    
    // Add travel tips based on group size
    if (numPeople >= 6) {
      response += "\n\n💡 TRAVEL TIPS FOR LARGE GROUPS:\n";
      response += "- Book accommodations well in advance\n";
      response += "- Consider hiring a private vehicle\n";
      response += "- Look for group dining packages\n";
      response += "- Book group tours for better rates";
    }

  } else if (destination) {
    response = `Let me help you plan your trip to ${destination}!\n\n`;
    response += `Famous Attractions in ${destination}:\n`;
    response += tripPlans[destination].famousFor.map(place => `- ${place}`).join("\n");
    response += "\n\nPlease let me know:\n";
    response += "1. How many days would you like to stay? (1-10 days)\n";
    response += "2. How many people are traveling? (1-10 people)\n\n";
    response += "Example: '3 days in " + destination + " for 4 people'";
  } else if (duration) {
    const durationNum = parseInt(duration);
    let suggestedDestinations = Object.keys(tripPlans).slice(0, 5);
    
    response = `For a ${duration}-day trip, here are some popular destinations:\n\n`;
    suggestedDestinations.forEach(place => {
      response += `${place}:\n`;
      response += `Famous for: ${tripPlans[place].famousFor.slice(0, 3).join(", ")}\n\n`;
    });
    response += "Please specify your chosen destination and number of travelers for a detailed plan!";
  }

  addMessage(response, "bot");
}

// Enhanced response handler for budget queries
function handleBudgetQuery(destination, duration, groupSize, userBudget = null) {
  const budgetDetails = getBudgetDetails(destination, duration, groupSize, userBudget);
  let response = "\n\n💰 BUDGET BREAKDOWN FOR " + destination.toUpperCase() + ":\n\n";

  // Package details with budget context
  const packages = [
    {
      name: "Budget-Friendly Package",
      amount: budgetDetails.budget,
      features: ["Basic comfortable hotels", "Regular transport", "Standard meals"]
    },
    {
      name: "Standard Package",
      amount: budgetDetails.standard,
      features: ["3-star hotels", "AC transport", "Quality restaurants"]
    },
    {
      name: "Luxury Package",
      amount: budgetDetails.luxury,
      features: ["4/5-star hotels", "Private AC transport", "Premium dining"]
    }
  ];

  packages.forEach(pkg => {
    const totalAmount = pkg.amount * groupSize;
    response += `🏷️ ${pkg.name}:\n`;
    response += `   Per person: ₹${pkg.amount}\n`;
    response += `   Total for ${groupSize} people: ₹${totalAmount}\n`;
    if (userBudget && userBudget >= totalAmount) {
      response += `   ✅ Within your budget!\n`;
    }
    response += `   Features:\n${pkg.features.map(f => `   - ${f}`).join("\n")}\n\n`;
  });

  // Add budget recommendation if user provided their budget
  if (budgetDetails.budgetRecommendation) {
    response += `\n💡 BUDGET RECOMMENDATION:\n${budgetDetails.budgetRecommendation}\n`;
  }

  // Add seasonal information
  if (budgetDetails.seasonalNote) {
    response += `\n🌤️ SEASONAL NOTE:\n${budgetDetails.seasonalNote}\n`;
  }

  // Add money saving tips
  response += "\n💡 MONEY-SAVING TIPS:\n";
  response += budgetDetails.moneyTips.map(tip => `- ${tip}`).join("\n");

  return response;
}

// Handle user input
sendButton.addEventListener("click", () => {
  const userText = userInput.value.trim();
  if (!userText) return;

  addMessage(userText, "user");
  userInput.value = "";

  setTimeout(() => handleBotResponse(userText), 1000);
});

// Add event listener for Enter key
document.getElementById('user-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission
        document.getElementById('send-button').click(); // Trigger send button click
    }
});
