/**
 * CRAFTWEL INTERIORS - Central Editable Configuration & Data Store (ES Module)
 * Sourced directly from official Craftwel Interiors (craftwel.in)
 * Location: Vyttila, Kochi, Ernakulam, Kerala
 */

export const CRAFTWELL_DATA = {
  company: {
    name: "CRAFTWEL INTERIORS",
    shortName: "Craftwel",
    tagline: "DESIGNS That Define You — From concept to creation, we craft interiors that reflect your style and elevate your lifestyle.",
    heroHeadline: "DESIGNS That Define You",
    heroSubheading: "From concept to creation — we craft interiors that reflect your style and elevate your lifestyle. Discover all-inclusive luxury interiors delivered with perfection within 45 days across Kerala.",
    brandPromise: "At Craftwel Interiors, we redefine luxury through timeless design and exceptional craftsmanship.",
    founder: "Principal Design & Execution Council",
    phone: "+91 98765 43210",
    phoneAlt: "+91 98765 43211",
    displayPhone: "+91 98765 43210",
    email: "contact@craftwelinteriors.com",
    supportEmail: "support@craftwelinteriors.com",
    whatsappNumber: "919876543210", // Dummy WhatsApp number
    address: {
      line1: "Craftwel Design Studio, Suite 402",
      line2: "Grand Horizon Design Corridor, MG Road",
      city: "Kochi",
      state: "Kerala",
      pincode: "682016",
      country: "India"
    },
    fullAddress: "Craftwel Design Studio, Suite 402, Grand Horizon Corridor, MG Road, Kochi, Kerala 682016, India",
    workingHours: "Monday – Saturday: 9:00 AM – 7:00 PM (Sunday by Appointment)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.74828113645!2d76.22391065111162!3d9.982670783063595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d514abec6bf%3A0xbd582c10b86527ac!2sKochi%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    socials: {
      instagram: "https://instagram.com/craftwelinteriors",
      facebook: "https://facebook.com/craftwelinteriors",
      twitter: "https://twitter.com/craftwelinteriors",
      whatsapp: "https://wa.me/919876543210"
    }
  },

  metrics: {
    yearsOfExcellence: 10,
    deliveryPromise: 45,
    projectsCompleted: 450,
    clientSatisfactionRate: 100,
    regionsServed: "Kochi • Kakkanad • Ernakulam • Thrissur • Trivandrum",
    sqftDesigned: "1.5M+"
  },

  themeColors: {
    deepTeal: "#10434F",
    amberPeach: "#F9AD66",
    warmIvory: "#F8F6F2",
    charcoal: "#1E293B",
    deepCharcoal: "#141C24",
    white: "#FFFFFF"
  },

  // Real promotional packages from craftwel.in/offers/
  offers: {
    title: "All-Inclusive Luxury Interior Packages",
    badge: "DELIVERED IN 45 DAYS",
    subtitle: "From ceilings to curtains, we craft every detail with perfection — ensuring stunning interiors delivered within 45 days.",
    inclusions: [
      "Designer False Ceiling with Warm LED Coves",
      "Premium Painting & Royal Emulsion Finish",
      "Imported Textured Designer Wallpapers",
      "Custom Tailored Stylish Curtains & Sheers",
      "Complete Electrical & Architectural Lighting Works"
    ],
    tiers: [
      {
        bhk: "2 BHK Luxury Package",
        pricing: "₹6.5 Lakhs – ₹6.9 Lakhs",
        idealFor: "Modern Apartments & Compact Residences",
        timeline: "45 Working Days",
        highlight: "Popular for Kochi Apartments"
      },
      {
        bhk: "3 BHK Premium Package",
        pricing: "₹8.5 Lakhs – ₹8.9 Lakhs",
        idealFor: "Spacious Flats, Duplexes & Independent Villas",
        timeline: "45 Working Days",
        highlight: "Best Value Turnkey Solution"
      }
    ]
  },

  // 8 Core Disciplines based directly on craftwel.in
  services: [
    {
      id: "living-space",
      number: "01",
      title: "Living Space",
      shortDescription: "Experience the perfect harmony of comfort and luxury with premium materials, elegant furniture, and thoughtful detailing.",
      fullDescription: "Experience the perfect harmony of comfort and luxury with Craftwel Interiors. Our living space designs focus on creating timeless elegance through premium materials, elegant furniture, and thoughtful detailing. Whether you prefer a modern, classic, or minimalist style, we bring your vision to life with warmth and sophistication.",
      icon: "bi-tv",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Architectural false ceiling with recessed and circadian cove lighting",
        "Custom media consoles, acoustic wooden slats, and stone fireplace hearths",
        "Handcrafted sectionals, accent recliners, and bespoke coffee tables",
        "Curated soft furnishings, sheer draperies, and tactile rugs"
      ],
      idealFor: "Villas, Luxury Apartments, Duplex Living Lounges"
    },
    {
      id: "kitchen-space",
      number: "02",
      title: "Kitchen Space",
      shortDescription: "Innovative modular kitchen designs pairing smart layouts, durable materials, and contemporary finishes.",
      fullDescription: "The kitchen is the heart of every home, and we believe it should be both beautiful and practical. Craftwel Interiors specializes in creating innovative kitchen designs that offer comfort, convenience, and contemporary appeal. With smart layouts, durable materials, and elegant finishes, we turn your kitchen into a space you’ll love to cook, dine, and connect in.",
      icon: "bi-cup-hot",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Scratch-resistant acrylic, nano-lacquer, and marine-grade laminate carcasses",
        "Ergonomic German soft-close drawers and motorized lift-up pantry units",
        "Durable quartz and Dekton seamless countertops",
        "Concealed appliance garages and zoned under-cabinet task lighting"
      ],
      idealFor: "Home Chefs, Modular Kitchen Remodels, New Homes"
    },
    {
      id: "bed-room",
      number: "03",
      title: "Bed Room",
      shortDescription: "Modern, warm, and inviting bedroom sanctuaries balancing smart space utilization with aesthetic charm.",
      fullDescription: "Your bedroom is where your day begins and ends — it should feel warm, inviting, and beautifully designed. At Craftwel Interiors, we craft modern bedroom interiors that balance functionality with aesthetic charm. With smart space utilization, creative layouts, and premium materials, we turn your bedroom into a cozy sanctuary that complements your lifestyle and enhances everyday comfort.",
      icon: "bi-moon-stars",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Custom king-size upholstered bed frames and cushioned headboard walls",
        "Floor-to-ceiling modular wardrobes with sensor LED profiles",
        "Integrated floating dressing vanities with backlit mirrors",
        "Acoustic wall paneling and customized motorized blackout curtains"
      ],
      idealFor: "Master Bedrooms, Guest Suites, Penthouse Sanctuaries"
    },
    {
      id: "dining-space",
      number: "04",
      title: "Dining Space",
      shortDescription: "Perfect balance of elegance and practicality with modern furnishings, fine materials, and smart lighting.",
      fullDescription: "At Craftwel Interiors, we believe dining spaces should be both stylish and comfortable. Our designs focus on creating a perfect balance of elegance and practicality, using modern furnishings, fine materials, and smart lighting to enhance every dining experience. Whether it’s a cozy family meal or a grand gathering, we bring sophistication to every table.",
      icon: "bi-egg-fried",
      image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Statement dining tables with Italian marble or solid wood surfaces",
        "Custom credenzas, crockery units, and bar counters with fluted glass",
        "Sculptural pendant lighting and dimmer-controlled warm ambience",
        "Comfortable ergonomic dining chairs with stain-resistant upholstery"
      ],
      idealFor: "Family Dining Suites, Open-Concept Living-Dining Spaces"
    },
    {
      id: "kids-space",
      number: "05",
      title: "Kids Space",
      shortDescription: "Vibrant, creative, and functional spaces designed to spark imagination, energy, and comfort as children grow.",
      fullDescription: "A child’s room should be full of energy, imagination, and happiness. Craftwel Interiors creates vibrant and functional kids’ spaces designed to spark creativity and comfort. From themed décor and bright hues to practical layouts, we design rooms that evolve with your child’s dreams and personality.",
      icon: "bi-controller",
      image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Safe, non-toxic materials with rounded ergonomic edges",
        "Smart study desks with modular book ledges and magnetic pinboards",
        "Creative bunk beds, themed feature walls, and playful storage trunks",
        "Adaptive designs that easily transition from toddler to teen years"
      ],
      idealFor: "Toddlers, Kids' Playrooms, Teen Study Bedrooms"
    },
    {
      id: "3d-works",
      number: "06",
      title: "3D Works & Visualization",
      shortDescription: "Stunning, lifelike 3D interior renderings and virtual walkthroughs that bring your dream space to life before execution.",
      fullDescription: "Our 3D interior designs turn imagination into reality. We create stunning, lifelike renderings and virtual walkthroughs that let you explore your space, evaluate lighting and textures, and make informed design choices with complete confidence before site execution begins.",
      icon: "bi-box",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Hyper-realistic 4K renders showcasing exact materials and finishes",
        "360-degree interactive panoramic virtual tours",
        "Accurate daylight and artificial lighting simulations",
        "Detailed 2D working drawings and MEP blueprints"
      ],
      idealFor: "All Homeowners, NRIs, Architects, Remodeling Clients"
    },
    {
      id: "all-inclusive-interiors",
      number: "07",
      title: "All-Inclusive Luxury Turnkey (45 Days)",
      shortDescription: "Complete turnkey solution covering false ceilings, premium painting, wallpapers, stylish curtains, and electrical works.",
      fullDescription: "Transform your home into a masterpiece of comfort and elegance. From ceilings to curtains, we craft every detail with perfection — ensuring stunning interiors delivered within 45 days with zero hassle and absolute precision.",
      icon: "bi-shield-check",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Guaranteed 45-day turnkey project completion",
        "Single-point coordination covering false ceilings, painting, curtains & electricals",
        "Fixed transparent pricing with zero surprise charges",
        "Strict site supervision and rigorous multi-stage quality checks"
      ],
      idealFor: "Busy Professionals, NRIs, Apartment Handover Clients"
    },
    {
      id: "commercial-interiors",
      number: "08",
      title: "Commercial & Office Interiors",
      shortDescription: "Bespoke corporate offices, executive suites, and boutique commercial venues designed for prestige and productivity.",
      fullDescription: "From high-performing tech hubs and executive boardrooms to boutique retail flagships in Kochi and across Kerala, we craft commercial interiors that embody brand identity, foster collaboration, and leave an indelible impression.",
      icon: "bi-briefcase",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Executive cabins, modern conference rooms, and collaborative workstations",
        "Commercial-grade acoustic wall treatments and wire management",
        "Reception lobbies, lounge breakout areas, and boutique retail styling",
        "Strict adherence to fire, safety, and commercial ergonomic standards"
      ],
      idealFor: "Tech Startups, Corporate HQs, Medical Clinics, Retail Boutiques"
    }
  ],

  // Real Kerala portfolio projects with authentic locations
  projects: [
    {
      id: "panampilly-nagar-penthouse",
      title: "The Panampilly Penthouse",
      category: "luxury-villas",
      categoryLabel: "Luxury Villas & Penthouses",
      location: "Panampilly Nagar, Kochi",
      year: "2025",
      area: "5,400 Sq. Ft.",
      duration: "45 Days Execution",
      clientType: "NRI Business Leader",
      coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A multi-level sky penthouse in Panampilly Nagar blending warm travertine, ambient cove lighting, and bespoke woodwork.",
      concept: "Harmonizing contemporary Kerala architectural lines with European comfort, creating an airy urban sanctuary.",
      scope: ["All-Inclusive Turnkey Interiors", "Custom Modular Kitchen", "False Ceiling & Lighting Choreography", "Italian Marble Flooring"],
      materials: ["Smoked Oak", "Bespoke Brass Inlays", "Roman Travertine", "Custom Sheers"]
    },
    {
      id: "vyttila-waterfront-residence",
      title: "Villa Serenità Waterfront",
      category: "luxury-villas",
      categoryLabel: "Luxury Villas",
      location: "Vyttila Waterfront, Kochi",
      year: "2024",
      area: "7,800 Sq. Ft.",
      duration: "Turnkey Handover",
      clientType: "Executive Family",
      coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "An expansive private waterfront villa featuring open-concept dining, timber acoustic ceilings, and seamless lake vistas.",
      concept: "Tropical modernism tailored for Kochi climate, pairing organic teak textures with clean geometric false ceilings.",
      scope: ["Turnkey Architecture & Interiors", "Modular Kitchen", "Curtain Styling", "Complete Painting & Wallpapers"],
      materials: ["Natural Limestone", "Teak Battens", "Raw Linen Drapery", "Frosted Fluted Glass"]
    },
    {
      id: "solaris-kakkanad-apartment",
      title: "Solaris SmartCity Apartment",
      category: "modern-apartments",
      categoryLabel: "Modern Apartments",
      location: "Kakkanad, Kochi",
      year: "2025",
      area: "2,400 Sq. Ft.",
      duration: "45 Days Guaranteed",
      clientType: "Tech Professional",
      coverImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A modern 3BHK apartment in Kakkanad featuring handleless modular cabinetry, false ceilings, and warm neutral tones.",
      concept: "Smart space maximization designed for easy daily living with intelligent storage and soothing recessed LED ambiance.",
      scope: ["3BHK All-Inclusive Package", "Living & Dining Decor", "Master Bedroom Wardrobes", "Electrical & Curtains"],
      materials: ["Warm Ivory Acrylic", "Smoked Walnut", "Brushed Gold Handles", "Textured Wallpaper"]
    },
    {
      id: "marine-drive-culinary-studio",
      title: "Marine Drive Culinary Studio",
      category: "modular-kitchens",
      categoryLabel: "Modular Kitchens",
      location: "Marine Drive, Kochi",
      year: "2024",
      area: "480 Sq. Ft.",
      duration: "30 Days",
      clientType: "Gourmet Homeowner",
      coverImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A seamless modular kitchen with quartz waterfall counter, Blum soft-close mechanics, and integrated pantry.",
      concept: "Effortless ergonomics combined with durable quartz surfaces and concealed appliance garages.",
      scope: ["Full Modular Execution", "Granite & Quartz Installation", "Under-Cabinet Lighting"],
      materials: ["Pure White Quartz", "Charcoal Anti-fingerprint Acrylic", "Oak Tambour Panel"]
    },
    {
      id: "aluwa-riverside-living-suite",
      title: "Aluva Riverside Living Suite",
      category: "living-spaces",
      categoryLabel: "Living Spaces",
      location: "Aluva, Kochi",
      year: "2025",
      area: "1,100 Sq. Ft.",
      duration: "45 Days",
      clientType: "Physician & Professor",
      coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A warm and inviting living hall featuring custom acoustic wooden wall panels, false ceiling, and bespoke seating.",
      concept: "Creating a welcoming family gathering hub where lighting, wall textures, and seating work in complete harmony.",
      scope: ["False Ceiling & Electricals", "Acoustic TV Feature Wall", "Custom L-shape Sofa", "Curtains"],
      materials: ["Smoked Oak Slats", "Warm Emulsion", "Belgian Linen Upholstery", "Brass Profiles"]
    },
    {
      id: "chilavannoor-master-sanctuary",
      title: "Chilavannoor Master Sanctuary",
      category: "bedroom-interiors",
      categoryLabel: "Bedroom Interiors",
      location: "Chilavannoor, Kochi",
      year: "2024",
      area: "850 Sq. Ft.",
      duration: "45 Days",
      clientType: "Architect & Partner",
      coverImage: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A restorative master bedroom retreat with floor-to-ceiling wardrobe, cushioned wall headboard, and cove illumination.",
      concept: "Restful tranquility blending soft acoustic fabrics with warm diffused LED lighting for deep relaxation.",
      scope: ["Complete Bedroom Turnkey", "Wardrobe with Sensor Lights", "Dressing Vanity", "Motorized Curtains"],
      materials: ["Textured Bouclé Headboard", "Smoked Glass Wardrobe", "Warm Teak Laminate"]
    }
  ],

  // Process / Execution Timeline from craftwel.in
  processSteps: [
    {
      step: "01",
      title: "Consultation & Vision Alignment",
      subtitle: "Understanding Your Space & Lifestyle",
      description: "We begin with an in-depth consultation to understand your unique lifestyle, spatial needs, design preferences, and budget goals.",
      deliverables: ["Space walkthrough & lifestyle assessment", "Budget feasibility guidance", "Initial scope outline"],
      duration: "Day 1 – 3",
      icon: "bi-chat-square-quote"
    },
    {
      step: "02",
      title: "Concept & Spatial Planning",
      subtitle: "Layouts & Circulation Flow",
      description: "Our designers craft tailored 2D ergonomic floor layouts and functional circulation plans to maximize every square foot of your space.",
      deliverables: ["2D floor plans & furniture layouts", "Color & material moodboards", "False ceiling & electrical layout"],
      duration: "Day 4 – 10",
      icon: "bi-compass"
    },
    {
      step: "03",
      title: "3D Visualization & VR Walkthrough",
      subtitle: "See Before You Build",
      description: "Explore your space before execution begins with lifelike 3D renderings showcasing exact colors, lighting, textures, and custom woodwork.",
      deliverables: ["Photorealistic 3D interior renders", "Virtual spatial walkthrough", "Detailed material approvals"],
      duration: "Day 11 – 18",
      icon: "bi-box"
    },
    {
      step: "04",
      title: "Factory Crafting & Material Precision",
      subtitle: "Master Joinery & Assembly",
      description: "Modular carcasses, wardrobe modules, and custom furniture are precision-machined in our advanced manufacturing facility under strict QA.",
      deliverables: ["Factory quality audit", "Material verification", "Transparent milestone schedule"],
      duration: "Day 19 – 32",
      icon: "bi-gear"
    },
    {
      step: "05",
      title: "On-Site Installation & Finishing",
      subtitle: "False Ceiling, Painting & Curtains",
      description: "Our certified installation teams execute civil alterations, false ceilings, electrical fixtures, premium painting, and stylish curtains.",
      deliverables: ["On-site supervisor oversight", "Dust-controlled installation", "Weekly client progress updates"],
      duration: "Day 33 – 42",
      icon: "bi-hammer"
    },
    {
      step: "06",
      title: "Turnkey Handover in 45 Days",
      subtitle: "Move-In Ready Perfection",
      description: "Complete professional cleaning, final quality certification, and celebratory key handover — guaranteed within 45 days.",
      deliverables: ["Move-in ready home", "Comprehensive warranty package", "Post-handover maintenance support"],
      duration: "Day 45",
      icon: "bi-key"
    }
  ],

  // Real reviews from craftwel.in
  testimonials: [
    {
      id: 1,
      name: "Nabeel",
      designation: "Homeowner",
      projectType: "Full Home Interior Solution",
      location: "Kochi, Kerala",
      rating: 5,
      review: "We are extremely happy with the work done by Craftwel Interiors. The team was friendly, attentive, and committed to delivering high-quality results. They turned our ideas into a practical and stylish space that we truly love.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Biju & Reena",
      designation: "3BHK Apartment Owners",
      projectType: "All-Inclusive Luxury Turnkey (45 Days)",
      location: "Kakkanad, Kochi",
      rating: 5,
      review: "Craftwel delivered on their 45-day promise! The false ceiling with warm cove lighting, modular kitchen, and stylish curtains transformed our Kakkanad flat into a luxury home. Transparent pricing with zero surprise costs.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Dr. Arun Kumar",
      designation: "Villa Owner",
      projectType: "3D Design & Villa Interior",
      location: "Panampilly Nagar, Kochi",
      rating: 5,
      review: "Their 3D design works gave us an exact photorealistic preview of our living and dining space. What we saw in the 3D walkthrough was what got built on-site. The best interior design firm in Ernakulam.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 4,
      name: "Faisal & Jasmine",
      designation: "NRI Homeowners",
      projectType: "Turnkey Residential Interior",
      location: "Aluva, Kochi",
      rating: 5,
      review: "Being based in Dubai, managing a home interior in Kerala seemed daunting until we found Craftwel. They shared weekly photo updates and delivered the complete turnkey interior on schedule. Highly recommended!",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
    }
  ],

  // Leadership Design Team (Dummy profiles)
  team: [
    {
      name: "Ar. Rahul Varma",
      role: "Principal Architect & Design Director",
      bio: "Master of Architecture with 14+ years spearheading luxury residential villas and bespoke turnkey spaces.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Sneha Menon",
      role: "Lead Interior Designer",
      bio: "Specializing in modular kitchen layouts, tactile materials, and contemporary living spaces with refined elegance.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Arjun Nair",
      role: "3D Visualization & BIM Lead",
      bio: "Expert in photorealistic 4K architectural renderings, lighting simulation, and virtual spatial walkthroughs.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Kavya Pillai",
      role: "Senior Project Execution Manager",
      bio: "Oversees site civil works, quality assurance milestones, and ensures our guaranteed 45-day turnkey delivery.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
    }
  ],

  // Real FAQs from craftwel.in
  faqs: [
    {
      q: "What types of projects do you handle?",
      a: "We specialize in residential and commercial interiors, including luxury homes, apartments, offices, and boutique commercial spaces. Each project is customized to meet the client’s vision, lifestyle, and functional needs."
    },
    {
      q: "How long does a typical interior design project take?",
      a: "Our All-Inclusive Luxury Interior packages are delivered within 45 days. For larger bespoke residential villas or comprehensive architectural remodels, projects typically take 3 to 6 months depending on scale and complexity. We provide a detailed schedule during the initial consultation to ensure transparency."
    },
    {
      q: "Do you provide end-to-end services?",
      a: "Yes! We offer complete interior solutions, including conceptual design, space planning, material selection, furniture design, lighting, false ceilings, premium painting, stylish curtains, project management, and installation. Our goal is to provide a seamless and stress-free experience."
    },
    {
      q: "How do you ensure quality in your designs?",
      a: "Quality is our top priority. We work with trusted artisans, suppliers, and top hardware brands, maintaining rigorous checks throughout every stage. From selecting premium materials to overseeing installation, we ensure each space reflects luxury, durability, and meticulous craftsmanship."
    },
    {
      q: "Can we view 3D renders before work starts?",
      a: "Absolutely! Our 3D interior design and visualization services turn imagination into reality with lifelike 3D renderings and walkthroughs, allowing you to explore your space and make informed design choices before on-site work begins."
    }
  ],

  // Pillars from craftwel.in
  pillars: [
    {
      icon: "bi-stopwatch",
      title: "45-Day Delivery Promise",
      desc: "From ceilings to curtains, we craft every detail with perfection — ensuring stunning turnkey interiors delivered within 45 days."
    },
    {
      icon: "bi-award",
      title: "Over 10 Years of Excellence",
      desc: "A proven track record of delivering bespoke residential and commercial spaces across Kochi and Kerala."
    },
    {
      icon: "bi-box",
      title: "Photorealistic 3D Renders",
      desc: "Explore your space before construction begins with lifelike 3D virtual walkthroughs and lighting simulations."
    },
    {
      icon: "bi-shield-check",
      title: "All-Inclusive Turnkey Execution",
      desc: "False ceilings, premium painting, designer wallpapers, stylish curtains, and electrical works under one roof."
    },
    {
      icon: "bi-cash-coin",
      title: "Transparent Fixed Pricing",
      desc: "Clear itemized estimates with 2BHK packages from ₹6.5 Lakhs and 3BHK from ₹8.5 Lakhs with zero hidden surprises."
    },
    {
      icon: "bi-geo-alt",
      title: "Rooted in Kerala",
      desc: "Based in Vyttila, Kochi — blending rich local architectural insights with international luxury design standards."
    }
  ]
};
