
import {
  FaTools,
  FaWrench,
  FaSyncAlt,
  FaBuilding,
  FaHeadset,
  FaClipboardCheck,
  FaShieldAlt,
  FaLayerGroup,
  FaAward,
  FaClock,
  FaLaptop,
  FaBolt,
  FaUsers,
  FaCog
} from "react-icons/fa";

const commonImage = "/images/elevators/standard-ss-elevator.png";

export const servicesData = {
  installation: {
    name: "Elevator Installation",
    shortName: "Installation",
    path: "/services/installation",
    icon: FaTools,
    heroTitle: "Elevator",
    heroHighlight: "Installation",
    heroDescription:
      "Professional and well planned elevator installation for new buildings and projects.",
    heroText:
      "MNC ELEVATOR provides installation services with a focus on safety, quality and reliable performance from day one.",
    heroImage: commonImage,
    overviewTitle: "About Elevator Installation",
    overview:
      "Our elevator installation service covers planning, coordination, installation and commissioning, based on your building requirements and selected elevator type. We follow a structured approach to support a smooth installation process.",
    overviewImage: commonImage,
    overviewPoints: [
      "New Building Projects",
      "Residential & Commercial",
      "Multiple Elevator Types"
    ],
    features: [
      {
        title: "Site Assessment",
        description: "Review of building layout and installation requirements.",
        icon: FaTools
      },
      {
        title: "Installation Planning",
        description: "Structured planning for smoother project execution.",
        icon: FaLayerGroup
      },
      {
        title: "Quality Installation",
        description: "Installation by trained and experienced technicians.",
        icon: FaCog
      },
      {
        title: "Testing & Commissioning",
        description: "System checks and commissioning for reliable operation.",
        icon: FaShieldAlt
      }
    ],
    processTitle: "Our Installation Process",
    processSubtitle:
      "A simple and structured process to get your elevator up and running.",
    process: [
      {
        title: "Consultation",
        description: "Understand your project requirements.",
        icon: FaHeadset
      },
      {
        title: "Site Survey",
        description: "Assess building conditions and scope.",
        icon: FaClipboardCheck
      },
      {
        title: "Planning",
        description: "Finalize elevator type and installation plan.",
        icon: FaLaptop
      },
      {
        title: "Installation",
        description: "On site installation by the technical team.",
        icon: FaTools
      },
      {
        title: "Commissioning",
        description: "Testing, safety checks and final handover.",
        icon: FaShieldAlt
      }
    ],
    benefits: [
      {
        title: "Professional Execution",
        description: "Installation support by skilled professionals.",
        icon: FaShieldAlt
      },
      {
        title: "Project Coordination",
        description: "Structured coordination throughout the project.",
        icon: FaBolt
      },
      {
        title: "Suitable for Various Projects",
        description: "Solutions for residential and commercial buildings.",
        icon: FaBuilding
      },
      {
        title: "Focus on Quality & Safety",
        description: "Attention to quality checks and safety practices.",
        icon: FaAward
      }
    ],
    faqs: [
      {
        question: "How long does an elevator installation take?",
        answer:
          "The installation timeline depends on the elevator type, building design and project scope. The expected schedule can be discussed after reviewing your requirements."
      },
      {
        question: "Do you handle residential and commercial installations?",
        answer:
          "Installation requirements can be discussed for residential, commercial and other building projects."
      },
      {
        question: "Is a site inspection required before installation?",
        answer:
          "A site assessment helps understand building conditions, available space and project requirements before planning the installation."
      },
      {
        question: "Will you also take care of testing and commissioning?",
        answer:
          "Testing and commissioning requirements can be included in the installation scope, based on the agreed project plan."
      },
      {
        question: "Can you help me choose the right elevator?",
        answer:
          "Yes. Share your building details and requirements with our team to discuss suitable elevator options."
      }
    ],
    ctaTitle: "Plan Your Elevator Installation Today",
    ctaText:
      "Talk to our team for a discussion about your project and installation requirements."
  },

  maintenance: {
    name: "Elevator Maintenance",
    shortName: "Maintenance",
    path: "/services/maintenance",
    icon: FaWrench,
    heroTitle: "Elevator",
    heroHighlight: "Maintenance",
    heroDescription:
      "Planned elevator maintenance to support smooth and dependable operation.",
    heroText:
      "Keep your elevator systems under regular observation with maintenance support tailored to your equipment and usage.",
    heroImage: commonImage,
    overviewTitle: "About Elevator Maintenance",
    overview:
      "Elevator maintenance involves periodic inspection, servicing and checking of key system components. A planned maintenance approach can help identify wear, support performance and address issues before they become more disruptive.",
    overviewImage: commonImage,
    overviewPoints: [
      "Periodic Inspection",
      "Component Checks",
      "Performance Monitoring"
    ],
    features: [
      {
        title: "Routine Inspection",
        description: "Review of elevator components and operating condition.",
        icon: FaClipboardCheck
      },
      {
        title: "Preventive Maintenance",
        description: "Planned servicing based on equipment requirements.",
        icon: FaCog
      },
      {
        title: "System Checks",
        description: "Checks of important elevator functions and components.",
        icon: FaShieldAlt
      },
      {
        title: "Service Reporting",
        description: "Clear communication about observed service requirements.",
        icon: FaLayerGroup
      }
    ],
    processTitle: "Our Maintenance Process",
    processSubtitle:
      "A planned approach to inspecting and maintaining elevator systems.",
    process: [
      {
        title: "Request",
        description: "Understand your elevator service requirements.",
        icon: FaHeadset
      },
      {
        title: "Inspection",
        description: "Review the elevator's operating condition.",
        icon: FaClipboardCheck
      },
      {
        title: "Servicing",
        description: "Carry out the agreed maintenance activities.",
        icon: FaWrench
      },
      {
        title: "Verification",
        description: "Review system operation after servicing.",
        icon: FaShieldAlt
      },
      {
        title: "Follow Up",
        description: "Discuss observations and further requirements.",
        icon: FaClock
      }
    ],
    benefits: [
      {
        title: "Planned Maintenance",
        description: "Structured service based on equipment requirements.",
        icon: FaClock
      },
      {
        title: "Component Attention",
        description: "Regular checks of important elevator components.",
        icon: FaCog
      },
      {
        title: "Performance Focus",
        description: "Support for consistent elevator operation.",
        icon: FaBolt
      },
      {
        title: "Service Coordination",
        description: "Clear communication about maintenance activities.",
        icon: FaUsers
      }
    ],
    faqs: [
      {
        question: "Why is regular elevator maintenance important?",
        answer:
          "Regular maintenance helps review elevator condition, identify wear and address service requirements."
      },
      {
        question: "What is checked during maintenance?",
        answer:
          "The inspection scope depends on the elevator model and service plan. Important operating components and safety related systems may be reviewed."
      },
      {
        question: "Can I request maintenance for an existing elevator?",
        answer:
          "You can contact our team with your elevator details to discuss the available maintenance requirements."
      },
      {
        question: "How often should maintenance be scheduled?",
        answer:
          "The schedule depends on equipment recommendations, usage, applicable requirements and the agreed service arrangement."
      },
      {
        question: "Can maintenance help identify potential issues?",
        answer:
          "Periodic inspections can help identify visible wear or operating concerns that may need further attention."
      }
    ],
    ctaTitle: "Keep Your Elevator Well Maintained",
    ctaText:
      "Contact our team to discuss a maintenance plan for your elevator."
  },

  amc: {
    name: "Annual Maintenance Contract (AMC)",
    shortName: "AMC",
    path: "/maintenance-amc",
    icon: FaSyncAlt,
    heroTitle: "Annual Maintenance",
    heroHighlight: "Contract (AMC)",
    heroDescription:
      "Structured elevator maintenance plans for planned service and ongoing care.",
    heroText:
      "Discuss an Annual Maintenance Contract suited to your elevator type, usage and service requirements.",
    heroImage: commonImage,
    overviewTitle: "About Annual Maintenance Contract",
    overview:
      "An Annual Maintenance Contract is a planned service arrangement for periodic elevator maintenance. The service scope, schedule and included activities should be agreed according to the elevator system and customer requirements.",
    overviewImage: commonImage,
    overviewPoints: [
      "Planned Service Schedule",
      "Periodic Maintenance",
      "Defined Service Scope"
    ],
    features: [
      {
        title: "Service Planning",
        description: "Discuss a maintenance schedule for your elevator.",
        icon: FaClipboardCheck
      },
      {
        title: "Periodic Visits",
        description: "Organized maintenance visits as per the agreed plan.",
        icon: FaClock
      },
      {
        title: "Equipment Review",
        description: "Review of elevator condition and service requirements.",
        icon: FaCog
      },
      {
        title: "Service Coordination",
        description: "Clear communication about planned maintenance activities.",
        icon: FaHeadset
      }
    ],
    processTitle: "How Our AMC Process Works",
    processSubtitle:
      "A clear process to discuss and organize your maintenance contract.",
    process: [
      {
        title: "Discussion",
        description: "Understand your elevator and service needs.",
        icon: FaHeadset
      },
      {
        title: "Assessment",
        description: "Review equipment details and current condition.",
        icon: FaClipboardCheck
      },
      {
        title: "Service Plan",
        description: "Discuss the proposed maintenance scope.",
        icon: FaLayerGroup
      },
      {
        title: "Agreement",
        description: "Confirm the agreed contract details.",
        icon: FaAward
      },
      {
        title: "Maintenance",
        description: "Follow the agreed maintenance schedule.",
        icon: FaWrench
      }
    ],
    benefits: [
      {
        title: "Planned Service",
        description: "Organized maintenance activities under an agreed plan.",
        icon: FaClock
      },
      {
        title: "Defined Scope",
        description: "Clear understanding of included service activities.",
        icon: FaClipboardCheck
      },
      {
        title: "Equipment Care",
        description: "Periodic attention to elevator operating condition.",
        icon: FaShieldAlt
      },
      {
        title: "Service Coordination",
        description: "A structured approach to ongoing maintenance.",
        icon: FaUsers
      }
    ],
    faqs: [
      {
        question: "What is covered under an AMC?",
        answer:
          "The coverage depends on the contract selected and agreed scope of work. Ask our team for the applicable details."
      },
      {
        question: "Is an AMC available for existing elevators?",
        answer:
          "Existing elevator systems can be assessed to discuss suitable maintenance contract options."
      },
      {
        question: "Does every AMC include repair work?",
        answer:
          "Repair coverage depends on the specific contract terms. Confirm the inclusions and exclusions before entering into an agreement."
      },
      {
        question: "Can I discuss a customized maintenance plan?",
        answer:
          "Yes. Share your elevator details and service expectations to discuss an appropriate contract scope."
      },
      {
        question: "How can I request an AMC proposal?",
        answer:
          "Use the enquiry form or contact our team with your elevator details and location."
      }
    ],
    ctaTitle: "Discuss an AMC for Your Elevator",
    ctaText:
      "Connect with our team to understand the maintenance contract options."
  },

  modernization: {
    name: "Elevator Modernization",
    shortName: "Modernization",
    path: "/elevator-modernization",
    icon: FaBuilding,
    heroTitle: "Elevator",
    heroHighlight: "Modernization",
    heroDescription:
      "Upgrade existing elevator systems with suitable components and updated features.",
    heroText:
      "Explore modernization options based on your elevator's age, condition, performance and building requirements.",
    heroImage: commonImage,
    overviewTitle: "About Elevator Modernization",
    overview:
      "Elevator modernization involves reviewing existing equipment and identifying components or systems that may benefit from an upgrade. The modernization scope depends on the elevator condition, compatibility and project requirements.",
    overviewImage: commonImage,
    overviewPoints: [
      "Existing Elevator Upgrades",
      "Component Assessment",
      "Updated System Options"
    ],
    features: [
      {
        title: "System Assessment",
        description: "Review existing elevator equipment and condition.",
        icon: FaClipboardCheck
      },
      {
        title: "Upgrade Planning",
        description: "Identify suitable modernization requirements.",
        icon: FaLayerGroup
      },
      {
        title: "Component Upgrades",
        description: "Discuss compatible components and system options.",
        icon: FaCog
      },
      {
        title: "System Verification",
        description: "Review operation after the agreed upgrade work.",
        icon: FaShieldAlt
      }
    ],
    processTitle: "Our Modernization Process",
    processSubtitle:
      "A considered approach to upgrading existing elevator systems.",
    process: [
      {
        title: "Consultation",
        description: "Understand the concerns with your existing elevator.",
        icon: FaHeadset
      },
      {
        title: "Assessment",
        description: "Review existing equipment and system condition.",
        icon: FaClipboardCheck
      },
      {
        title: "Planning",
        description: "Discuss suitable upgrade options and scope.",
        icon: FaLayerGroup
      },
      {
        title: "Upgrade",
        description: "Carry out the agreed modernization work.",
        icon: FaTools
      },
      {
        title: "Verification",
        description: "Review the upgraded system's operation.",
        icon: FaShieldAlt
      }
    ],
    benefits: [
      {
        title: "Updated Components",
        description: "Explore suitable upgrades for existing equipment.",
        icon: FaCog
      },
      {
        title: "Project Based Planning",
        description: "Modernization scope based on system assessment.",
        icon: FaClipboardCheck
      },
      {
        title: "Performance Review",
        description: "Review system operation and upgrade requirements.",
        icon: FaBolt
      },
      {
        title: "Long Term Planning",
        description: "Consider future service and equipment needs.",
        icon: FaClock
      }
    ],
    faqs: [
      {
        question: "What is elevator modernization?",
        answer:
          "It is the process of upgrading selected parts or systems of an existing elevator based on its condition and requirements."
      },
      {
        question: "When should I consider modernization?",
        answer:
          "You may consider an assessment if your elevator has ageing components, recurring issues or needs updated features."
      },
      {
        question: "Does modernization require replacing the complete elevator?",
        answer:
          "Not always. The scope depends on the existing system, component condition and modernization objectives."
      },
      {
        question: "Can an existing elevator be assessed first?",
        answer:
          "Yes. An assessment helps understand the existing equipment and identify possible upgrade requirements."
      },
      {
        question: "How do I discuss a modernization project?",
        answer:
          "Contact our team with your elevator details, building location and the improvements you are considering."
      }
    ],
    ctaTitle: "Give Your Existing Elevator a New Direction",
    ctaText:
      "Discuss suitable modernization possibilities with our team."
  },

  repair: {
    name: "Elevator Repair",
    shortName: "Repair",
    path: "/services/repair",
    icon: FaTools,
    heroTitle: "Elevator",
    heroHighlight: "Repair",
    heroDescription:
      "Elevator troubleshooting and repair support for identified equipment issues.",
    heroText:
      "Share your elevator problem with our team to discuss inspection and appropriate repair requirements.",
    heroImage: commonImage,
    overviewTitle: "About Elevator Repair",
    overview:
      "Elevator repair services address identified faults and equipment issues. The repair approach depends on inspection findings, elevator model, component condition and the nature of the reported problem.",
    overviewImage: commonImage,
    overviewPoints: [
      "Fault Assessment",
      "Component Inspection",
      "Repair Coordination"
    ],
    features: [
      {
        title: "Issue Assessment",
        description: "Understand the reported elevator operating problem.",
        icon: FaClipboardCheck
      },
      {
        title: "Fault Inspection",
        description: "Review relevant components and system conditions.",
        icon: FaWrench
      },
      {
        title: "Repair Work",
        description: "Discuss and carry out the agreed repair activities.",
        icon: FaTools
      },
      {
        title: "Operation Review",
        description: "Review elevator operation after repair work.",
        icon: FaShieldAlt
      }
    ],
    processTitle: "Our Repair Process",
    processSubtitle:
      "A structured approach to understand and address elevator issues.",
    process: [
      {
        title: "Report Issue",
        description: "Share the elevator problem with our team.",
        icon: FaHeadset
      },
      {
        title: "Inspection",
        description: "Review the reported fault and equipment condition.",
        icon: FaClipboardCheck
      },
      {
        title: "Diagnosis",
        description: "Identify the repair requirements.",
        icon: FaCog
      },
      {
        title: "Repair",
        description: "Carry out the agreed repair work.",
        icon: FaTools
      },
      {
        title: "Review",
        description: "Check system operation after repair.",
        icon: FaShieldAlt
      }
    ],
    benefits: [
      {
        title: "Issue Focused Assessment",
        description: "Attention to the reported elevator problem.",
        icon: FaClipboardCheck
      },
      {
        title: "Technical Inspection",
        description: "Review of relevant elevator components.",
        icon: FaWrench
      },
      {
        title: "Repair Coordination",
        description: "Clear discussion of the proposed repair scope.",
        icon: FaUsers
      },
      {
        title: "Operational Review",
        description: "Review of elevator operation after service work.",
        icon: FaShieldAlt
      }
    ],
    faqs: [
      {
        question: "Can I request repair for an existing elevator?",
        answer:
          "You can contact our team with your elevator model, location and the issue you are experiencing."
      },
      {
        question: "What information should I share?",
        answer:
          "Share the elevator type, building location, a description of the issue and any relevant error indication."
      },
      {
        question: "Do you inspect the elevator before repair?",
        answer:
          "The repair scope is determined after understanding the reported issue and reviewing the relevant equipment condition."
      },
      {
        question: "Can you repair all elevator brands?",
        answer:
          "Service availability depends on the elevator model, equipment condition and technical requirements. Contact our team to discuss compatibility."
      },
      {
        question: "What should I do if an elevator stops working?",
        answer:
          "Keep users away from unsafe areas, follow the building's emergency procedure and contact the designated elevator service provider. Do not attempt to open doors or repair the system yourself."
      }
    ],
    ctaTitle: "Need Help With an Elevator Issue?",
    ctaText:
      "Contact our team and share the details of your elevator repair requirement."
  },

  "technical-support": {
    name: "Technical Support",
    shortName: "Technical Support",
    path: "/services/technical-support",
    icon: FaHeadset,
    heroTitle: "Elevator",
    heroHighlight: "Technical Support",
    heroDescription:
      "Technical assistance for elevator service queries and equipment requirements.",
    heroText:
      "Connect with our team to discuss elevator related questions, system information and technical service needs.",
    heroImage: commonImage,
    overviewTitle: "About Elevator Technical Support",
    overview:
      "Technical support helps customers discuss elevator equipment questions, operating concerns and service requirements. The appropriate support depends on the elevator model and the information available about the issue.",
    overviewImage: commonImage,
    overviewPoints: [
      "Technical Queries",
      "Equipment Information",
      "Service Guidance"
    ],
    features: [
      {
        title: "Technical Queries",
        description: "Discuss elevator related technical questions.",
        icon: FaHeadset
      },
      {
        title: "Equipment Guidance",
        description: "Share relevant elevator model and system information.",
        icon: FaCog
      },
      {
        title: "Service Coordination",
        description: "Identify the appropriate service requirement.",
        icon: FaUsers
      },
      {
        title: "Issue Escalation",
        description: "Discuss next steps for issues requiring inspection.",
        icon: FaClipboardCheck
      }
    ],
    processTitle: "Our Technical Support Process",
    processSubtitle:
      "A clear approach to understanding your technical support needs.",
    process: [
      {
        title: "Connect",
        description: "Reach out with your technical query.",
        icon: FaHeadset
      },
      {
        title: "Understand",
        description: "Share elevator details and issue information.",
        icon: FaClipboardCheck
      },
      {
        title: "Review",
        description: "Review the information and support requirement.",
        icon: FaLaptop
      },
      {
        title: "Coordinate",
        description: "Discuss the appropriate next step.",
        icon: FaUsers
      },
      {
        title: "Follow Up",
        description: "Continue communication about the query.",
        icon: FaClock
      }
    ],
    benefits: [
      {
        title: "Technical Communication",
        description: "A point of contact for elevator related queries.",
        icon: FaHeadset
      },
      {
        title: "Equipment Understanding",
        description: "Support discussions based on system details.",
        icon: FaCog
      },
      {
        title: "Service Coordination",
        description: "Help identify the appropriate service requirement.",
        icon: FaUsers
      },
      {
        title: "Clear Next Steps",
        description: "Discuss what information or action may be needed.",
        icon: FaClipboardCheck
      }
    ],
    faqs: [
      {
        question: "What type of technical support can I request?",
        answer:
          "You can contact our team with elevator related questions, equipment details and service concerns."
      },
      {
        question: "What information should I provide?",
        answer:
          "Share the elevator model if available, building location and a clear description of your query."
      },
      {
        question: "Can technical support help with an elevator fault?",
        answer:
          "Our team can discuss the reported issue and advise on the appropriate service assessment or next step."
      },
      {
        question: "Can I request support for an existing elevator?",
        answer:
          "Yes. Share your elevator details and support requirements with our team."
      },
      {
        question: "How can I contact technical support?",
        answer:
          "Use the contact options on this page to send your query to the MNC ELEVATOR team."
      }
    ],
    ctaTitle: "Need Technical Assistance?",
    ctaText:
      "Talk to our team about your elevator related technical questions."
  }
};
