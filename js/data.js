/**
 * CRAFTWELL INTERIORS - Central Editable Configuration & Data Store
 * All company details, metrics, services, projects, process steps, and reviews
 * can be edited directly here without modifying HTML templates.
 */

window.CRAFTWELL_DATA = {
  // Company Information (Easily editable by business owner)
  company: {
    name: "CRAFTWELL INTERIORS",
    shortName: "Craftwell",
    tagline: "Crafting Spaces. Creating Experiences.",
    founder: "Lead Architectural & Interior Design Council",
    phone: "+91 98765 43210", // EDITABLE: Replace with company contact number
    displayPhone: "+91 98765 43210",
    email: "enquiry@craftwellinteriors.com", // EDITABLE: Replace with company email
    supportEmail: "design@craftwellinteriors.com",
    whatsappNumber: "919876543210", // Numbers only with country code (e.g. 91 for India)
    address: {
      line1: "Studio 402, The Artisan Boulevard",
      line2: "100ft Design Corridor, Indiranagar",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560038",
      country: "India"
    },
    fullAddress: "Studio 402, The Artisan Boulevard, 100ft Design Corridor, Indiranagar, Bangalore 560038, India",
    workingHours: "Monday – Saturday: 9:30 AM – 7:30 PM (Sunday by Appointment)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985558960139!2d77.63851507578051!3d12.972772987342898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a70717bc4b%3A0x7d6f5f3e9a0f0bf6!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    socials: {
      instagram: "https://instagram.com/craftwellinteriors",
      pinterest: "https://pinterest.com/craftwellinteriors",
      linkedin: "https://linkedin.com/company/craftwell-interiors",
      facebook: "https://facebook.com/craftwellinteriors",
      youtube: "https://youtube.com/@craftwellinteriors"
    }
  },

  // Company Metrics & Credentials (Editable figures)
  metrics: {
    yearsOfExcellence: 14,
    projectsCompleted: 350,
    clientSatisfactionRate: 99,
    luxuryHomesDelivered: 280,
    designAwardsWon: 18,
    sqftDesigned: "1.8M+"
  },

  // Color Palette Reference
  themeColors: {
    warmIvory: "#F5F1EA",
    charcoal: "#1D1D1B",
    bronze: "#B18A62",
    sandBeige: "#D8C7B3",
    deepCharcoal: "#252321",
    white: "#FFFFFF"
  },

  // Services Directory (8 Required Categories)
  services: [
    {
      id: "residential-interior-design",
      number: "01",
      title: "Residential Interior Design",
      shortDescription: "Bespoke spatial design for luxury villas, apartments, and private residences tailored to your lifestyle.",
      fullDescription: "From comprehensive spatial planning to refined material curation, our residential interior design turns architecture into deeply personal sanctuaries. We balance functional ergonomics with haute aesthetic curation.",
      icon: "bi-house-heart",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      features: [
        "End-to-end bespoke interior architecture",
        "Space optimization and custom layouts",
        "Curated European luxury furniture sourcing",
        "Art, sculpture and soft furnishings styling",
        "Acoustic and atmospheric lighting blueprints"
      ],
      idealFor: "Homeowners, Villa Owners, Luxury Duplexes"
    },
    {
      id: "modular-kitchen-design",
      number: "02",
      title: "Modular Kitchen Design",
      shortDescription: "State-of-the-art culinary studios pairing German engineering with Italian marble and bespoke cabinetry.",
      fullDescription: "The kitchen is the soulful epicenter of modern luxury living. We create ergonomic, weather-resistant, intelligent culinary spaces equipped with Blum hardware, quartz surfaces, and concealed smart appliances.",
      icon: "bi-cup-hot",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Anti-fingerprint nano-lacquer & veneer finishes",
        "Motorized push-to-open and ergonomic lift systems",
        "Quartz, Dekton & Italian Statuario countertops",
        "Integrated climate-controlled wine cellars",
        "Zoned task, ambient, and under-cabinet illumination"
      ],
      idealFor: "Gourmet Enthusiasts, Premium Residences"
    },
    {
      id: "living-room-design",
      number: "03",
      title: "Living Room Design",
      shortDescription: "Grand entertainment and conversation zones designed with monumental proportions and tactile warmth.",
      fullDescription: "Create a memorable first impression with high-ceiling lounge arrangements, acoustic wall paneling, bespoke statement lighting, and signature fireplace features that foster both grand gatherings and intimate moments.",
      icon: "bi-tv",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Custom media consoles and acoustic paneling",
        "Architectural false ceilings and coved illumination",
        "Statement focal walls in travertine and fluted wood",
        "Custom handcrafted sectionals and accent chairs",
        "Lush imported wool-silk rugs and drapery"
      ],
      idealFor: "Penthouses, Luxury Apartments, Modern Mansions"
    },
    {
      id: "bedroom-interior-design",
      number: "04",
      title: "Bedroom Interior Design",
      shortDescription: "Serene private suites featuring walk-in dressing sanctuaries, soothing textures, and acoustic tranquility.",
      fullDescription: "Crafting deeply restful retreats where sensory wellness is prioritized. Featuring bespoke upholstered headboards, walk-in closets with glass and leather detailing, and circadian lighting fixtures.",
      icon: "bi-moon-stars",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Sound-insulated acoustic wall panelling",
        "Walk-in wardrobes with sensor LED illumination",
        "Custom king-size upholstered bed structures",
        "Ensuite powder room & vanity integration",
        "Motorized blackout and sheer automation"
      ],
      idealFor: "Master Suites, Guest Pavilions, Penthouse Bedrooms"
    },
    {
      id: "office-interior-design",
      number: "05",
      title: "Office Interior Design",
      shortDescription: "Inspiring executive workspaces and collaborative studios that stimulate innovation and prestige.",
      fullDescription: "We craft contemporary corporate headquarters and executive office environments that embody brand identity, foster high-performing creative collaboration, and enhance employee well-being.",
      icon: "bi-briefcase",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Ergonomic workstations with wire management",
        "Glass-partitioned executive boardroom suites",
        "Biophilic design with indoor vertical greenery",
        "Integrated smart audio-visual conference systems",
        "Breakout lounges and barista beverage hubs"
      ],
      idealFor: "Corporate HQs, Tech Enterprises, Family Offices"
    },
    {
      id: "commercial-interior-design",
      number: "06",
      title: "Commercial Interior Design",
      shortDescription: "High-impact retail flagship stores, luxury hospitality lounges, and experiential commercial spaces.",
      fullDescription: "Creating commercial venues that deliver unforgettable guest experiences. Every line, illumination angle, and material choice is calibrated to increase dwell time and reinforce brand supremacy.",
      icon: "bi-building",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Experiential visual merchandising zoning",
        "Commercial-grade high traffic durable finishes",
        "Thematic lighting choreography",
        "Customer journey and flow optimization",
        "Regulatory and fire safety compliant design"
      ],
      idealFor: "Luxury Boutiques, High-End Cafes, Wellness Spas"
    },
    {
      id: "full-home-interior-solutions",
      number: "07",
      title: "Full Home Interior Solutions",
      shortDescription: "Turnkey architectural execution from bare-shell handover to turnkey styling and final key delivery.",
      fullDescription: "Our signature white-glove turnkey program handles everything: civil modifications, electrical replanning, false ceilings, bespoke carpentry, MEP engineering, smart automation, and final white-glove styling.",
      icon: "bi-gem",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Dedicated project director & site supervisor",
        "Fixed-cost, transparent milestones with zero surprises",
        "Comprehensive 10-year structural warranty",
        "Smart home automation (lighting, climate, security)",
        "Post-handover concierge maintenance service"
      ],
      idealFor: "Gated Community Villas, New Homeowners, Expats"
    },
    {
      id: "custom-furniture-decor",
      number: "08",
      title: "Custom Furniture & Decor",
      shortDescription: "Artisanal, one-of-a-kind furniture pieces crafted by master joiners using seasoned hardwoods and brass.",
      fullDescription: "When standard luxury isn't enough, our studio manufactures bespoke furniture pieces. From statement dining tables in live-edge walnut to hand-stitched leather lounge chairs and bronze-accented shelving.",
      icon: "bi-brush",
      image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=85",
      features: [
        "Ethically sourced teak, walnut, and white oak",
        "Hand-patinated solid brass and bronze accents",
        "Bespoke marble table tops and stone carvings",
        "Exclusive handwoven upholstery textiles",
        "Lifetime craftsmanship structural guarantee"
      ],
      idealFor: "Art Collectors, Curated Homes, Bespoke Projects"
    }
  ],

  // Portfolio Projects (Across 6 Required Categories)
  projects: [
    {
      id: "the-aurora-penthouse",
      title: "The Aurora Penthouse",
      category: "luxury-villas",
      categoryLabel: "Luxury Villas",
      location: "Indiranagar, Bangalore",
      year: "2025",
      area: "6,800 Sq. Ft.",
      duration: "7 Months",
      clientType: "Private Tech Entrepreneur",
      coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A multi-level sky penthouse blending warm travertine stone, bronze accents, and panoramic urban vistas.",
      concept: "Harmonizing raw architectural geometry with tactile, serene materials to create a modern sanctuary high above the vibrant city.",
      scope: ["Complete Architectural Remodel", "Custom Millwork", "Smart Home Automation", "Italian Marble Flooring"],
      materials: ["Roman Silver Travertine", "Brushed Bronze", "Smoked European Oak", "Bouclé Textiles"]
    },
    {
      id: "villa-serenita",
      title: "Villa Serenità",
      category: "luxury-villas",
      categoryLabel: "Luxury Villas",
      location: "Whitefield, Bangalore",
      year: "2024",
      area: "9,200 Sq. Ft.",
      duration: "9 Months",
      clientType: "Real Estate Visionary",
      coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "An expansive private estate featuring seamless indoor-outdoor courtyards and sculptural timber ceilings.",
      concept: "Mediterranean warmth reimagined for tropical Bangalore climate, integrating courtyards, water reflections, and natural limestone.",
      scope: ["Turnkey Architecture & Interiors", "Landscape Integration", "Lighting Architecture", "Art Commissioning"],
      materials: ["Portuguese Limestone", "Teak Battens", "Raw Linen", "Fluted Glass"]
    },
    {
      id: "solaris-modern-residence",
      title: "Solaris Residence",
      category: "modern-apartments",
      categoryLabel: "Modern Apartments",
      location: "Koramangala, Bangalore",
      year: "2025",
      area: "3,400 Sq. Ft.",
      duration: "4 Months",
      clientType: "Fintech Executive",
      coverImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "Minimalist urban apartment showcasing warm neutral tones, fluted timber, and customized ergonomic cabinetry.",
      concept: "Sculptural minimalism designed to maximize natural ventilation and daylight while maintaining warm visual comfort.",
      scope: ["Spatial Reconfiguration", "Modular Millwork", "Integrated Audio-Visual", "Lighting Design"],
      materials: ["Warm Ivory Plaster", "Walnut Veneer", "Brushed Gold Fixtures", "Microcement"]
    },
    {
      id: "the-nordic-minimalist-kitchen",
      title: "The Nordic Culinary Haven",
      category: "modular-kitchens",
      categoryLabel: "Modular Kitchens",
      location: "Lavelle Road, Bangalore",
      year: "2024",
      area: "650 Sq. Ft.",
      duration: "6 Weeks",
      clientType: "Culinary Artist",
      coverImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A handleless chef-grade kitchen with Dekton waterfall island, concealed pantries, and zoned lighting.",
      concept: "Effortless ergonomics combined with monolithic stone volumes and anti-glare architectural lighting.",
      scope: ["Full Modular Execution", "Concealed Smart Appliance Integration", "Custom Bar Setup"],
      materials: ["Dekton Aura Island", "Fenix NTM Matt Charcoal", "Oak Tambour Panels"]
    },
    {
      id: "monochrome-haven-living",
      title: "The Monolith Living Suite",
      category: "living-spaces",
      categoryLabel: "Living Spaces",
      location: "Sadashivanagar, Bangalore",
      year: "2025",
      area: "1,200 Sq. Ft.",
      duration: "8 Weeks",
      clientType: "Art Gallerist",
      coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A double-height living room featuring bespoke fireplace hearth, curated sculptures, and tailored seating.",
      concept: "Curating a gallery-inspired atmosphere where furniture acts as functional art objects against monolithic walls.",
      scope: ["Fireplace Architecture", "Acoustic Wall Paneling", "Custom Sectional Sofas", "Art Lighting"],
      materials: ["Nero Marquina Marble", "Champagne Bronze", "Belgian Linen", "Cast Bronze"]
    },
    {
      id: "zenith-sanctuary-master-suite",
      title: "The Zenith Master Sanctuary",
      category: "bedroom-interiors",
      categoryLabel: "Bedroom Interiors",
      location: "Sarjapur Road, Bangalore",
      year: "2024",
      area: "950 Sq. Ft.",
      duration: "7 Weeks",
      clientType: "Surgeon & Physician",
      coverImage: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "A private retreat featuring a floating king bed, fluted glass walk-in wardrobe, and brass vanity details.",
      concept: "Circadian wellness and acoustic isolation, creating a sensory oasis for deep restorative rest.",
      scope: ["Acoustic Engineering", "Walk-in Wardrobe System", "Ensuite Master Bath Connection"],
      materials: ["Cashmere Fabric Headboard", "Smoked Glass", "Hand-brushed Brass", "Walnut Flooring"]
    },
    {
      id: "the-lumina-executive-workspace",
      title: "Lumina Executive Suite",
      category: "commercial-spaces",
      categoryLabel: "Commercial Spaces",
      location: "UB City, Bangalore",
      year: "2025",
      area: "4,500 Sq. Ft.",
      duration: "3 Months",
      clientType: "Global Venture Fund",
      coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "An authoritative yet warm corporate headquarters designed for high-stakes investor negotiations.",
      concept: "Redefining corporate prestige with residential warmth, acoustic privacy pods, and bespoke leatherwork.",
      scope: ["Boardroom AV Design", "Executive Lounges", "Custom Leather Desks", "Coffee Barista Bar"],
      materials: ["Cognac Saddle Leather", "Quarter-cut Walnut", "Acoustic Slat Walls", "Polished Terrazzo"]
    },
    {
      id: "atelier-botanica-cafe-lounge",
      title: "Atelier Botanica Lounge",
      category: "commercial-spaces",
      categoryLabel: "Commercial Spaces",
      location: "Indiranagar, Bangalore",
      year: "2024",
      area: "2,800 Sq. Ft.",
      duration: "2 Months",
      clientType: "Hospitality Collective",
      coverImage: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
      gallery: [
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85"
      ],
      shortDesc: "An immersive botanical culinary lounge pairing arched terracotta niches with lush greenery and bronze fixtures.",
      concept: "A biophilic experiential destination celebrating earthy clay pigments and ambient warm illumination.",
      scope: ["Turnkey Hospitality Design", "Custom Curved Banquettes", "Bar Counter Millwork", "Biophilic Planters"],
      materials: ["Terracotta Lime Wash", "Verde Alpi Green Marble", "Hand-hammered Brass", "Rattan Cane"]
    }
  ],

  // 6-Step Design & Execution Process (Required)
  processSteps: [
    {
      step: "01",
      title: "Consultation",
      subtitle: "Listening & Vision Alignment",
      description: "We begin with an in-depth dialogue to discover your daily habits, design preferences, spatial aspirations, and investment budget.",
      deliverables: ["Lifestyle discovery questionnaire", "Spatial feasibility review", "Initial project scope estimate"],
      duration: "Week 1",
      icon: "bi-chat-square-quote"
    },
    {
      step: "02",
      title: "Concept & Planning",
      subtitle: "Spatial Architecture & Moodboards",
      description: "Our design architects translate your brief into functional floor layout blueprints, circulation flow diagrams, and curated material mood palettes.",
      deliverables: ["2D ergonomic floor plans", "Color & tactile material boards", "Initial lighting philosophy"],
      duration: "Weeks 2 – 3",
      icon: "bi-compass"
    },
    {
      step: "03",
      title: "3D Design & Visualization",
      subtitle: "Photorealistic Immersion",
      description: "Experience your future home before construction begins with cinematic 3D renders showcasing true materials, lighting, and custom joinery.",
      deliverables: ["Photorealistic 4K render views", "360-degree spatial walkthroughs", "Joinery detail mockups"],
      duration: "Weeks 3 – 5",
      icon: "bi-box"
    },
    {
      step: "04",
      title: "Material Selection",
      subtitle: "Studio Touch & Experience",
      description: "Visit our design studio or guided quarry tours to physically feel and approve marble slabs, veneer grains, hardware mechanics, and fabrics.",
      deliverables: ["Approved physical material sample box", "Exhaustive BOQ (Bill of Quantities)", "Fixed budget confirmation"],
      duration: "Weeks 5 – 6",
      icon: "bi-layers"
    },
    {
      step: "05",
      title: "Execution & Installation",
      subtitle: "Precision Engineering",
      description: "Our master craftsmen and certified MEP engineers execute civil works, false ceilings, and precision modular installation under strict QA supervision.",
      deliverables: ["Weekly milestone progress videos", "Dedicated site engineer on-ground", "Continuous quality audits"],
      duration: "Weeks 7 – 14",
      icon: "bi-hammer"
    },
    {
      step: "06",
      title: "Final Handover",
      subtitle: "White-Glove Delivery",
      description: "Deep professional sanitization, artwork placement, styling, and a celebratory handover with comprehensive warranty documents and care manuals.",
      deliverables: ["Turnkey white-glove styling", "10-year warranty certificate", "As-built drawings & care guide"],
      duration: "Week 15",
      icon: "bi-key"
    }
  ],

  // Demonstration Testimonials (Clearly marked as client reviews)
  testimonials: [
    {
      id: 1,
      name: "Vikram & Ananya Malhotra",
      designation: "Villa Homeowners",
      projectType: "Complete Luxury Villa Interior (9,200 sq.ft)",
      location: "Whitefield, Bangalore",
      rating: 5,
      review: "Craftwell Interiors exceeded our loftiest expectations. Their attention to detail in balancing Italian marble with warm fluted wood was sublime. The 3D visualizations matched the real delivered villa down to the millimeter. Truly world-class craftsmanship.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Rohit Nambiar",
      designation: "Managing Director, Apex Ventures",
      projectType: "Executive Penthouse Interior (6,800 sq.ft)",
      location: "Indiranagar, Bangalore",
      rating: 5,
      review: "As someone who travels extensively across Europe and Tokyo, I wanted a modern sanctuary that reflected calm sophistication. Craftwell's turnkey execution was seamless—zero budget overruns, crystal-clear weekly updates, and impeccable bespoke furniture.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Meera & Rajesh Singhania",
      designation: "Duplex Owners",
      projectType: "Modular Kitchen & Living Suite",
      location: "Koramangala, Bangalore",
      rating: 5,
      review: "The modular kitchen Craftwell engineered for us is both a culinary triumph and a work of art. The motorized cabinetry, Dekton stone surfaces, and intelligent lighting have completely transformed how our family hosts friends. Simply outstanding.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 4,
      name: "Aditya Vardhan",
      designation: "Principal Partner, Nova Legal",
      projectType: "Commercial Office Headquarters",
      location: "UB City, Bangalore",
      rating: 5,
      review: "Craftwell managed the design and execution of our 4,500 sq.ft law chambers. The acoustic engineering, executive boardroom aesthetic, and lighting scheme project exactly the prestige and authority our clientele expects.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    }
  ],

  // Leadership Team (For About Us)
  team: [
    {
      name: "Aarav Deshmukh",
      role: "Principal Architect & Founder",
      bio: "Masters in Interior Architecture from Politecnico di Milano with over 16 years directing international high-end residential projects.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Sunaina Roy",
      role: "Design Director & Material Specialist",
      bio: "Former design lead for bespoke European luxury ateliers, specializing in bespoke joinery, stone craftsmanship, and sensory spaces.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Marcus Vance",
      role: "Head of 3D Visualization & Computational Design",
      bio: "Pioneering real-time spatial visualization and VR walkthroughs to give clients hyper-realistic previews of their architectural spaces.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Pooja Hegde",
      role: "Chief of Project Execution & Quality",
      bio: "Civil engineer with 12 years overseeing turnkey execution, strict timelines, quality assurance, and precision site engineering.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80"
    }
  ],

  // Why Choose Craftwell - Core Pillars
  pillars: [
    {
      icon: "bi-pencil-square",
      title: "Customized Design Solutions",
      desc: "Every blueprint is born from scratch; no templates, no recycled plans. Your space is entirely bespoke to your lifestyle."
    },
    {
      icon: "bi-bounding-box-circles",
      title: "Functional & Modern Spaces",
      desc: "We marry high editorial aesthetics with ergonomic intelligence, ensuring effortless everyday usability and flow."
    },
    {
      icon: "bi-shield-check",
      title: "Quality Materials Only",
      desc: "We exclusively partner with certified Italian stone quarries, German hardware makers (Blum, Hafele), and seasoned hardwood suppliers."
    },
    {
      icon: "bi-gear-wide-connected",
      title: "Professional Execution",
      desc: "Dedicated project leads, strict gantt schedules, zero subcontractor dilution, and continuous 150-point quality check audits."
    },
    {
      icon: "bi-chat-dots",
      title: "Transparent Communication",
      desc: "Comprehensive itemized BOQs, transparent milestone payment schedules, and real-time weekly video construction logs."
    },
    {
      icon: "bi-stars",
      title: "Attention to Every Detail",
      desc: "From 1mm shadow-gap reveals and flush skirting to acoustic door seals and circadian lighting, perfection is our baseline."
    }
  ],

  // Frequently Asked Questions
  faqs: [
    {
      q: "What is your typical project timeline from consultation to handover?",
      a: "Depending on scale, modular kitchen and apartment interiors typically take 6 to 10 weeks, while full-scale luxury villas and commercial penthouses range from 12 to 24 weeks. A precise project gantt schedule is locked into your initial contract."
    },
    {
      q: "Do you offer turnkey execution or design-only services?",
      a: "We offer both! Most clients prefer our Turnkey Solution where we handle everything from civil modifications and carpentry to styling and deep cleaning. However, we also provide comprehensive Design & 3D Visualization Blueprints for clients with their own contractors."
    },
    {
      q: "How does the pricing and billing milestone system work?",
      a: "We provide an exhaustive, transparent Bill of Quantities (BOQ) with zero hidden charges. Payments are strictly linked to verified physical milestones (e.g., Design signoff, Carcass completion, Factory dispatch, Final installation)."
    },
    {
      q: "What warranties do you provide on Craftwell interiors?",
      a: "We provide a comprehensive 10-Year Warranty on our modular woodwork and hardware mechanisms, alongside manufacturer warranties on branded materials, plus a 1-year complimentary maintenance support plan."
    },
    {
      q: "Can we visit current ongoing sites or your design studio?",
      a: "Absolutely. We warmly welcome clients to our Indiranagar design studio to touch marble slabs, veneer finishes, and lighting scenes, as well as schedule guided visits to our ongoing villa projects."
    }
  ]
};
