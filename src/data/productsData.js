
const mainProductPath = "/assets/images/01-main-product-images/";
const elevatorPath = `${mainProductPath}elevators/`;
const specializedPath = `${mainProductPath}specialized/`;
const overviewPath = "/assets/images/02-overview-images/";
const applicationPath = "/assets/images/03-applications-images/";
const designPath = "/assets/images/04-design-options/";

const fallbackImage = `${elevatorPath}standard-ss-elevator.png`;

const commonProcess = (items) =>
  items.map((item, index) => ({
    number: `0${index + 1}`,
    title: item[0],
    description: item[1],
  }));

const createProduct = (product) => ({
  ...product,
  features: product.features.map((item) => ({
    icon: item[0],
    title: item[1],
    description: item[2],
  })),
  applications: product.applications.map((item) => ({
    title: item[0],
    image: item[1],
    icon: item[2],
    description: item[0],
  })),
  designOptions: product.designOptions.map((item) => ({
    title: item[0],
    image: item[1],
  })),
  process: commonProcess(product.process),
  faqs: product.faqs.map((item) => ({
    question: item[0],
    answer: item[1],
  })),
});

export const productsData = [
  // 01. HOME ELEVATORS
  createProduct({
    id: 1,
    slug: "home-elevators",
    name: "Home Elevators",
    category: "Residential Elevator Solutions",
    subtitle: "Comfort, Convenience and Accessibility for Modern Homes.",
    description:
      "Residential elevator solutions designed to enhance mobility, add convenience and complement your home.",

    heroImage: `${elevatorPath}standard-ss-elevator.png`,
    overviewImage: `${overviewPath}home-elevator-overview.webp`,

    overviewLabel: "OVERVIEW",
    overviewTitle: "Make Every Floor Feel Within Reach.",
    overviewDescription:
      "A home elevator from MNC ELEVATOR brings everyday convenience and improved accessibility to your residential space.",

    overviewPoints: [
      "Designed for residential use",
      "Compact and space efficient options",
      "Multiple interior finish choices",
      "Planned around your building layout",
    ],

    heroHighlights: [
      "Space Efficient",
      "Safety Focused",
      "Aesthetic Design",
    ],

    featuresTitle: "Designed for the Way You Live.",
    featuresSubtitle:
      "Features for comfort, safety and long term performance.",

    features: [
      ["home", "Residential Design", "Ideal for homes and private residences."],
      ["shield", "Safety Focused", "Safety features as per applicable standards."],
      ["expand", "Space Efficient", "Options to suit different space requirements."],
      ["palette", "Interior Choices", "Finish choices to match your home."],
      ["settings", "Reliable Operation", "Designed for comfortable performance."],
    ],

    applications: [
      ["Private Residences", `${applicationPath}home-private-residences.webp`, "home", "Convenient vertical movement for private homes."],
      ["Luxury Homes", `${applicationPath}home-luxury-homes.webp`, "gem", "Elevator interiors for premium architecture."],
      ["Multi Storey Homes", `${applicationPath}home-multi-storey-homes.webp`, "layers", "Residential elevator solutions for multiple levels."],
    ],

    designOptions: [
      ["Stainless Steel Finish", `${designPath}home-stainless-steel-finish.webp`],
      ["Glass Inspired Design", `${designPath}home-glass-inspired-design.webp`],
      ["Custom Interiors", `${designPath}home-custom-interiors.webp`],
    ],

    process: [
      ["Consultation", "Understand your requirements and building layout."],
      ["Planning", "Explore a suitable solution and design."],
      ["Installation", "Coordinate installation as per the approved plan."],
      ["Support", "Discuss service and maintenance assistance."],
    ],

    faqs: [
      ["What is a home elevator?", "A home elevator is designed for residential buildings to help people move conveniently between floors."],
      ["Can a home elevator be planned for an existing house?", "A suitable solution may be planned after evaluating available space and building requirements."],
      ["Can I choose the interior design?", "Interior finishes can be discussed according to your preferences and project requirements."],
      ["How do I know which elevator is suitable?", "Our team can discuss your building layout, available space and requirements."],
      ["How can I request a quotation?", "Contact MNC ELEVATOR with your project details to discuss your requirements."],
    ],

    relatedProducts: [
      "passenger-elevators",
      "glass-elevators",
      "capsule-elevators",
    ],
  }),

  // 02. PASSENGER ELEVATORS
  createProduct({
    id: 2,
    slug: "passenger-elevators",
    name: "Passenger Elevators",
    category: "Passenger Transportation Solutions",
    subtitle: "Comfortable Vertical Mobility for Modern Buildings.",
    description:
      "Passenger elevator solutions planned for residential, commercial and institutional buildings.",

    heroImage: `${specializedPath}passenger-elevator.webp`,
    overviewImage: `${overviewPath}passenger-elevator-overview.webp`,

    overviewLabel: "ABOUT PASSENGER ELEVATORS",
    overviewTitle: "Make Every Journey More Convenient.",
    overviewDescription:
      "Passenger elevators support everyday movement between floors. MNC ELEVATOR helps plan suitable solutions around building layout, expected usage and interior preferences.",

    overviewPoints: [
      "Solutions for different building types",
      "Passenger movement planning",
      "Interior finish and cabin choices",
      "Project based installation planning",
    ],

    heroHighlights: [
      "Everyday Mobility",
      "Modern Interiors",
      "Project Planning",
    ],

    featuresTitle: "Designed Around Passenger Movement.",
    featuresSubtitle:
      "Explore elevator features and configurations according to your building requirements.",

    features: [
      ["users", "Passenger Convenience", "Planned to support everyday movement within a building."],
      ["shield", "Safety Considerations", "Safety requirements considered during project planning."],
      ["settings", "Operational Planning", "Configuration discussed according to intended usage."],
      ["palette", "Cabin Finishes", "Interior appearance and finish options."],
      ["building", "Building Integration", "Solutions planned around available space and building design."],
    ],

    applications: [
      ["Residential Buildings", `${applicationPath}passenger-residential-buildings.webp`, "home", "Passenger movement in apartments and residences."],
      ["Commercial Offices", `${applicationPath}passenger-commercial-offices.webp`, "building", "Vertical mobility for office environments."],
      ["Hotels and Institutions", `${applicationPath}passenger-hotels-institutions.webp`, "users", "Elevator planning for visitor and occupant movement."],
    ],

    designOptions: [
      ["Contemporary Cabin Finish", `${designPath}passenger-contemporary-cabin-finish.webp`],
      ["Stainless Steel Interiors", `${designPath}passenger-stainless-steel-interiors.webp`],
      ["Custom Cabin Appearance", `${designPath}passenger-custom-cabin-appearance.webp`],
    ],

    process: [
      ["Requirement Discussion", "Understand building usage and passenger movement needs."],
      ["Site Assessment", "Review available space and project conditions."],
      ["Solution Planning", "Discuss a suitable elevator configuration and design."],
      ["Installation Support", "Coordinate installation and subsequent support."],
    ],

    faqs: [
      ["Where can passenger elevators be used?", "Passenger elevators can be considered for residential buildings, offices, hotels and other buildings."],
      ["How is a passenger elevator selected?", "Selection depends on building layout, number of floors, expected usage and project requirements."],
      ["Can the cabin interior be customised?", "Cabin finishes and appearance can be discussed according to the project."],
      ["Can passenger elevators be planned for existing buildings?", "Existing buildings can be assessed to understand available space and installation feasibility."],
      ["How can I discuss a passenger elevator project?", "Contact MNC ELEVATOR with your building details and requirements."],
    ],

    relatedProducts: [
      "mrl-elevators",
      "glass-elevators",
      "home-elevators",
    ],
  }),

  // 03. GLASS ELEVATORS
  createProduct({
    id: 3,
    slug: "glass-elevators",
    name: "Glass Elevators",
    category: "Architectural Elevator Solutions",
    subtitle: "A Contemporary Look for Modern Architecture.",
    description:
      "Glass elevator concepts that combine vertical mobility with a distinctive architectural appearance.",

    heroImage: `${specializedPath}glass-elevator.webp`,
    overviewImage: `${overviewPath}glass-elevator-overview.webp`,

    overviewLabel: "ABOUT GLASS ELEVATORS",
    overviewTitle: "Bring Design and Movement Together.",
    overviewDescription:
      "Glass elevators can become a distinctive part of a building's architecture. Explore design possibilities that complement the surroundings.",

    overviewPoints: [
      "Contemporary visual appearance",
      "Glass focused design possibilities",
      "Project specific layout planning",
      "Interior and finish choices",
    ],

    heroHighlights: [
      "Modern Appearance",
      "Visual Design",
      "Custom Planning",
    ],

    featuresTitle: "Where Architecture Meets Mobility.",
    featuresSubtitle:
      "Explore design possibilities for projects that value appearance and functional planning.",

    features: [
      ["gem", "Distinctive Appearance", "A contemporary elevator style for selected architectural spaces."],
      ["layers", "Glass Design Options", "Explore suitable glass and framing design concepts."],
      ["palette", "Interior Coordination", "Finish choices that complement the surrounding architecture."],
      ["building", "Architectural Integration", "Planning based on building structure and available location."],
      ["settings", "Project Based Design", "Configuration discussed according to project needs."],
    ],

    applications: [
      ["Modern Residences", `${applicationPath}glass-modern-residences.webp`, "home", "Glass elevator concepts for selected residential projects."],
      ["Hotels and Lobbies", `${applicationPath}glass-hotels-lobbies.webp`, "building", "Design focused elevator installations for hospitality spaces."],
      ["Commercial Spaces", `${applicationPath}glass-commercial-spaces.webp`, "layers", "Architectural elevator solutions for commercial environments."],
    ],

    designOptions: [
      ["Transparent Glass Concept", `${designPath}glass-transparent-glass-concept.webp`],
      ["Framed Glass Design", `${designPath}glass-framed-glass-design.webp`],
      ["Custom Interior Finish", `${designPath}glass-transparent-glass-concept.webp`],
    ],

    process: [
      ["Design Consultation", "Discuss the desired appearance and project requirements."],
      ["Site Evaluation", "Review building structure and installation location."],
      ["Design Coordination", "Plan suitable glass, framing and interior options."],
      ["Installation Support", "Coordinate the approved project installation."],
    ],

    faqs: [
      ["What is a glass elevator?", "A glass elevator uses glass elements as part of its cabin or surrounding architectural design."],
      ["Where can glass elevators be installed?", "They may be considered for suitable residences, hotels and commercial buildings."],
      ["Can the glass elevator design be customised?", "Design elements, framing and interior finishes can be discussed according to project requirements."],
      ["Can a glass elevator be added to an existing building?", "Building structure, available space and installation conditions need to be assessed."],
      ["How can I discuss a glass elevator project?", "Share your project details with MNC ELEVATOR to discuss design possibilities."],
    ],

    relatedProducts: [
      "capsule-elevators",
      "home-elevators",
      "passenger-elevators",
    ],
  }),

  // 04. CAPSULE ELEVATORS
  createProduct({
    id: 4,
    slug: "capsule-elevators",
    name: "Capsule Elevators",
    category: "Panoramic Elevator Solutions",
    subtitle: "Distinctive Elevator Design for Modern Architecture.",
    description:
      "Capsule elevator concepts designed to bring a striking architectural element to selected projects.",

    heroImage: `${specializedPath}capsule-elevator.webp`,
    overviewImage: `${overviewPath}capsule-elevator-overview.webp`,

    overviewLabel: "ABOUT CAPSULE ELEVATORS",
    overviewTitle: "Make Architecture More Distinctive.",
    overviewDescription:
      "Capsule elevators combine vertical transportation with a recognisable panoramic design. Planning depends on building structure, placement and project vision.",

    overviewPoints: [
      "Distinctive capsule appearance",
      "Panoramic design possibilities",
      "Building specific planning",
      "Custom finish discussions",
    ],

    heroHighlights: [
      "Panoramic Style",
      "Modern Design",
      "Project Focused",
    ],

    featuresTitle: "A Distinctive View of Vertical Mobility.",
    featuresSubtitle:
      "Explore capsule elevator concepts for selected architectural environments.",

    features: [
      ["gem", "Signature Appearance", "A distinctive visual element for contemporary buildings."],
      ["layers", "Panoramic Concepts", "Explore panoramic cabin design possibilities."],
      ["palette", "Custom Finishes", "Discuss interior materials and finish combinations."],
      ["building", "Architectural Placement", "Plan the elevator location around the building design."],
      ["settings", "Project Configuration", "Design based on project requirements."],
    ],

    applications: [
      ["Luxury Residences", `${applicationPath}capsule-luxury-residences.webp`, "home", "A distinctive elevator feature for selected private properties."],
      ["Hotels and Resorts", `${applicationPath}capsule-hotels-and-resorts.webp`, "gem", "Panoramic design concepts for hospitality architecture."],
      ["Commercial Buildings", `${applicationPath}capsule-commercial-buildings.webp`, "building", "Architectural elevator solutions for suitable public spaces."],
    ],

    designOptions: [
      ["Panoramic Glass Concept", `${designPath}capsule-panoramic-glass-concept.webp`],
      ["Contemporary Metal Finish", `${designPath}capsule-contemporary-metal-finish.webp`],
      ["Custom Cabin Design", `${designPath}capsule-custom-cabin-design.webp`],
    ],

    process: [
      ["Project Discussion", "Understand the desired design and intended application."],
      ["Architectural Assessment", "Review placement, structure and available space."],
      ["Design Planning", "Discuss suitable cabin appearance and configuration."],
      ["Installation Coordination", "Coordinate the approved project and support requirements."],
    ],

    faqs: [
      ["What is a capsule elevator?", "A capsule elevator is a design focused elevator concept often associated with panoramic cabin architecture."],
      ["Where are capsule elevators considered?", "They may be considered for selected hotels, commercial buildings, resorts and residential projects."],
      ["Can capsule elevator designs be customised?", "Design and finish possibilities can be discussed according to building and project requirements."],
      ["Does a capsule elevator need special building planning?", "Its placement and installation require assessment of building structure and available space."],
      ["How can I request a capsule elevator consultation?", "Contact MNC ELEVATOR and share your project details."],
    ],

    relatedProducts: [
      "glass-elevators",
      "passenger-elevators",
      "home-elevators",
    ],
  }),

  // 05. HOSPITAL BED LIFT
  createProduct({
    id: 5,
    slug: "hospital-elevators",
    name: "Hospital Bed Lift",
    category: "Healthcare Elevator Solutions",
    subtitle: "Dedicated Vertical Movement for Healthcare Environments.",
    description:
      "Hospital bed lift solutions planned for healthcare facilities, with consideration for patient movement, bed transportation and the operational layout of the building.",

    heroImage: `${specializedPath}mediguard-hospital-lift.webp`,
    overviewImage: `${overviewPath}hospital-bed-lift-overview.webp`,

    overviewLabel: "ABOUT HOSPITAL BED LIFTS",
    overviewTitle: "Plan Vertical Movement Around Patient Care.",
    overviewDescription:
      "Healthcare facilities require carefully planned vertical movement. Hospital bed lift projects should consider patient and bed transportation, equipment movement and the operational layout of the facility.",

    overviewPoints: [
      "Healthcare environment planning",
      "Patient and staff movement considerations",
      "Building layout assessment",
      "Project specific installation planning",
    ],

    heroHighlights: [
      "Healthcare Planning",
      "User Convenience",
      "Project Focused",
    ],

    featuresTitle: "Planned Around Healthcare Operations.",
    featuresSubtitle:
      "Consider important building and operational requirements when planning hospital bed lifts.",

    features: [
      ["shield", "Safety Considerations", "Planning that considers applicable safety requirements."],
      ["users", "Patient Movement", "Consideration for patient and attendant transportation."],
      ["expand", "Space Assessment", "Review cabin and entrance requirements for intended use."],
      ["settings", "Operational Planning", "Consider daily facility movement and operational needs."],
      ["building", "Healthcare Integration", "Planning around hospital layout and service areas."],
    ],

    applications: [
      ["Hospitals", `${applicationPath}hospital-hospitals.webp`, "building", "Elevator planning for patient, visitor and staff movement."],
      ["Medical Centres", `${applicationPath}hospital-medical-centres.webp`, "shield", "Vertical mobility considerations for healthcare facilities."],
      ["Healthcare Institutions", `${applicationPath}hospital-healthcare-institutions.webp`, "users", "Project planning for healthcare buildings and service areas."],
    ],

    designOptions: [
      ["Healthcare Focused Cabin", `${designPath}hospital-healthcare-focused-cabin.webp`],
      ["Practical Interior Layout", `${designPath}hospital-practical-interior-layout.webp`],
      ["Project Specific Finishes", `${designPath}hospital-project-specific-finishes.webp`],
    ],

    process: [
      ["Facility Consultation", "Discuss healthcare operations and movement requirements."],
      ["Site Assessment", "Review building layout, access and available space."],
      ["Solution Planning", "Discuss a suitable elevator configuration for the facility."],
      ["Installation Support", "Coordinate installation and project support requirements."],
    ],

    faqs: [
      ["What is a Hospital Bed Lift?", "A hospital bed lift supports vertical movement of patients, beds, staff and equipment within healthcare buildings."],
      ["What should be considered when planning a hospital bed lift?", "Planning should consider building layout, intended use, patient movement, equipment requirements and applicable safety standards."],
      ["Can a hospital bed lift accommodate stretcher movement?", "The required cabin and entrance dimensions must be assessed against the intended stretcher and building requirements."],
      ["Can a hospital bed lift be planned for an existing facility?", "An existing facility can be assessed to review available space, structure and installation feasibility."],
      ["How can a healthcare facility discuss its requirements?", "Contact MNC ELEVATOR with facility details and intended usage to begin a project discussion."],
    ],

    relatedProducts: [
      "passenger-elevators",
      "goods-elevators",
      "mrl-elevators",
    ],
  }),

  // 06. GOODS LIFT
  createProduct({
    id: 6,
    slug: "goods-elevators",
    name: "Goods Lift",
    category: "Goods and Material Movement Solutions",
    subtitle: "Machine Room Goods Lift for Material Movement.",
    description:
      "MNC ELEVATOR Goods Lift is specified as a machine room type solution with a capacity range of 0.5 ton to 3 ton and a listed speed of 1 mtr/sec.",

    heroImage: `${specializedPath}titan-freight-lift.webp`,
    overviewImage: `${overviewPath}goods-lift-overview.webp`,

    overviewLabel: "GOODS LIFT SPECIFICATIONS",
    overviewTitle: "A Practical Solution for Moving Goods.",
    overviewDescription:
      "The brochure lists a machine room type Goods Lift with SS center opening automatic door and IFG manual gate options. Final suitability should be confirmed against site and project requirements.",

    overviewPoints: [
      "Type: MR (Machine Room)",
      "Capacity: 0.5 ton to 3 ton",
      "Speed: 1 mtr/sec",
      "SS Center Opening Auto Door",
      "IFG Manual Gate",
    ],

    heroHighlights: [
      "0.5 to 3 Ton Capacity",
      "1 mtr/sec Speed",
      "Machine Room Type",
    ],

    featuresTitle: "Goods Lift Features and Options.",
    featuresSubtitle:
      "Features and optional equipment listed in the MNC ELEVATOR brochure.",

    features: [
      ["shield", "ARD", "Automatic Rescue Device is listed in the brochure."],
      ["phone", "Alarm Call", "Alarm call is listed as a feature."],
      ["flame", "Fireman Switch", "Fireman switch is listed as a feature."],
      ["monitor", "LCD Display", "Optional display feature."],
      ["phone", "Intercom", "Optional communication feature."],
      ["fingerprint", "Biometric Access Control", "Optional access control feature."],
      ["camera", "CCTV", "Optional monitoring feature."],
      ["monitor", "Touch Display", "Optional touch display feature."],
    ],

    applications: [
      ["Warehouses", `${applicationPath}goods-warehouses.webp`, "layers", "Vertical material movement in warehouse environments."],
      ["Factories", `${applicationPath}goods-factories.webp`, "settings", "Goods transportation planning for manufacturing facilities."],
      ["Commercial Buildings", `${applicationPath}goods-commercial-buildings.webp`, "building", "Material movement between floors in commercial spaces."],
    ],

    designOptions: [
      ["Industrial Cabin Finish", `${designPath}goods-industrial-cabin-finish.webp`],
      ["Loading Access Planning", `${designPath}goods-loading-access-planning.webp`],
      ["Project Based Configuration", `${designPath}goods-industrial-cabin-finish.webp`],
    ],

    process: [
      ["Usage Discussion", "Understand material type and movement requirements."],
      ["Site Assessment", "Review loading access and building conditions."],
      ["Configuration Planning", "Discuss a suitable goods lift configuration."],
      ["Installation Support", "Coordinate installation and operational support."],
    ],

    faqs: [
      ["What is the listed Goods Lift capacity?", "The brochure lists a capacity range of 0.5 ton to 3 ton."],
      ["What is the listed Goods Lift speed?", "The brochure lists a speed of 1 mtr/sec."],
      ["Which door options are listed?", "The brochure lists an SS center opening automatic door and an IFG manual gate."],
      ["Which features are listed?", "ARD, Alarm Call and Fireman Switch are listed. LCD Display, Intercom, Biometric Access Control, CCTV and Touch Display are optional."],
      ["How can I discuss a goods lift requirement?", "Share your material movement needs and building details with MNC ELEVATOR for a project consultation."],
    ],

    relatedProducts: [
      "car-elevators",
      "hospital-elevators",
      "passenger-elevators",
    ],
  }),

  // 07. CAR ELEVATORS
  createProduct({
    id: 7,
    slug: "car-elevators",
    name: "Car Elevators",
    category: "Automotive Elevator Solutions",
    subtitle: "A Smarter Approach to Vertical Vehicle Movement.",
    description:
      "Car elevator solutions planned around vehicle dimensions, parking layouts, available space and the operational needs of projects.",

    heroImage: `${specializedPath}apex-autovault-car-lift.webp`,
    overviewImage: `${overviewPath}car-elevator-overview.webp`,

    overviewLabel: "ABOUT CAR ELEVATORS",
    overviewTitle: "Make Vehicle Movement Part of Your Plan.",
    overviewDescription:
      "Car elevators provide a way to move vehicles between building levels where suitable parking layouts and project conditions allow.",

    overviewPoints: [
      "Vehicle dimensions assessment",
      "Parking layout planning",
      "Access and movement considerations",
      "Project specific configuration",
    ],

    heroHighlights: [
      "Vehicle Movement",
      "Parking Solutions",
      "Project Planning",
    ],

    featuresTitle: "Designed Around Vehicle Movement.",
    featuresSubtitle:
      "Explore the main considerations for planning a car elevator installation.",

    features: [
      ["car", "Vehicle Compatibility", "Consider vehicle dimensions and intended usage."],
      ["expand", "Space Assessment", "Review available space and parking layout."],
      ["shield", "Safety Planning", "Consider applicable safety and operational requirements."],
      ["settings", "Movement Planning", "Discuss vehicle entry, exit and movement requirements."],
      ["building", "Site Integration", "Plan around the building structure and parking arrangement."],
    ],

    applications: [
      ["Residential Parking", `${applicationPath}car-residential-parking.webp`, "home", "Vehicle movement planning for suitable residential buildings."],
      ["Commercial Parking", `${applicationPath}car-commercial-parking.webp`, "building", "Car elevator concepts for selected commercial parking projects."],
      ["Automotive Facilities", `${applicationPath}car-automotive-facilities.webp`, "car", "Vehicle transportation planning for suitable automotive environments."],
    ],

    designOptions: [
      ["Modern Vehicle Platform", `${designPath}car-premium-vehicle-cabin-design.webp`],
      ["Parking Integrated Design", `${designPath}car-heavy-duty-platform-finish.webp`],
      ["Custom Project Appearance", `${designPath}car-industrial-safety-and-flooring.webp`],
    ],

    process: [
      ["Vehicle Requirement Review", "Discuss vehicle dimensions and intended movement."],
      ["Site Assessment", "Review parking layout, structure and available space."],
      ["Solution Planning", "Discuss suitable configuration and access requirements."],
      ["Installation Coordination", "Coordinate the approved project installation."],
    ],

    faqs: [
      ["What is a car elevator?", "A car elevator is designed to move vehicles vertically between different levels of a suitable building or parking facility."],
      ["Where can car elevators be used?", "They may be considered for suitable residential parking, commercial parking and automotive facilities."],
      ["What details are needed to plan a car elevator?", "Vehicle dimensions, building layout, parking arrangement and intended usage are important planning considerations."],
      ["Can a car elevator be installed in an existing building?", "The structure, access, available space and installation conditions must be assessed before confirming feasibility."],
      ["How can I request a car elevator consultation?", "Contact MNC ELEVATOR with your vehicle and project details to discuss suitable options."],
    ],

    relatedProducts: [
      "goods-elevators",
      "passenger-elevators",
      "mrl-elevators",
    ],
  }),

  // 08. MRL ELEVATORS
  createProduct({
    id: 8,
    slug: "mrl-elevators",
    name: "MRL Elevators",
    category: "Machine Room Less Elevator Solutions",
    subtitle: "Explore Modern Machine Room Less Elevator Planning.",
    description:
      "Machine Room Less elevator solutions planned around building layout, available space and project requirements.",

    heroImage: `${specializedPath}mrl-elevator.webp`,
    overviewImage: `${overviewPath}mrl-elevator-overview.webp`,

    overviewLabel: "ABOUT MRL ELEVATORS",
    overviewTitle: "Explore Space Conscious Elevator Planning.",
    overviewDescription:
      "Machine Room Less elevators are designed without a separate conventional machine room. Their suitability depends on building design, equipment arrangement and project requirements.",

    overviewPoints: [
      "Machine room less configuration",
      "Building layout assessment",
      "Space planning considerations",
      "Project specific installation planning",
    ],

    heroHighlights: [
      "Space Conscious",
      "Modern Solutions",
      "Building Integration",
    ],

    featuresTitle: "A Modern Approach to Elevator Planning.",
    featuresSubtitle:
      "Explore the important design and planning considerations for MRL elevators.",

    features: [
      ["expand", "Space Planning", "Explore configurations that do not require a separate conventional machine room."],
      ["settings", "Equipment Integration", "Planning around equipment arrangement and building design."],
      ["building", "Building Compatibility", "Assessment of building structure and available space."],
      ["shield", "Safety Considerations", "Applicable safety and installation requirements considered."],
      ["palette", "Cabin Design Choices", "Interior finish possibilities for different building environments."],
    ],

    applications: [
      ["Residential Buildings", `${applicationPath}mrl-residential-buildings.webp`, "home", "MRL elevator planning for suitable residential buildings."],
      ["Office Buildings", `${applicationPath}mrl-office-buildings.webp`, "building", "Vertical mobility planning for selected office projects."],
      ["Commercial Properties", `${applicationPath}mrl-commercial-properties.webp`, "layers", "Machine room less elevator concepts for suitable commercial buildings."],
    ],

    designOptions: [
      ["Contemporary Cabin Finish", `${designPath}mrl-brushed-steel-cabin-finish.webp`],
      ["Stainless Steel Interior", `${designPath}mrl-warm-wood-and-stone-interior.webp`],
      ["Custom Cabin Appearance", `${designPath}mrl-premium-dark-panel-design.webp`],
    ],

    process: [
      ["Project Consultation", "Understand the building and elevator requirements."],
      ["Building Assessment", "Review available space and technical project conditions."],
      ["Configuration Planning", "Discuss a suitable machine room less arrangement."],
      ["Installation Support", "Coordinate installation and project support."],
    ],

    faqs: [
      ["What does MRL mean in elevators?", "MRL stands for Machine Room Less. It refers to an elevator arrangement that does not require a separate conventional machine room."],
      ["What are the benefits of an MRL elevator?", "An MRL arrangement can reduce the need for a separate machine room, subject to building design and equipment requirements."],
      ["Can an MRL elevator be used in residential buildings?", "MRL elevators may be considered for suitable residential projects after reviewing building conditions."],
      ["Can an existing building accommodate an MRL elevator?", "The building structure, available space and installation conditions need to be assessed."],
      ["How can I discuss an MRL elevator project?", "Contact MNC ELEVATOR with your building details to discuss possible configurations."],
    ],

    relatedProducts: [
      "passenger-elevators",
      "home-elevators",
      "goods-elevators",
    ],
  }),
];
