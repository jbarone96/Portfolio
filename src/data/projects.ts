import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    title: "Flowboard",
    slug: "flowboard",
    category: "Full-Stack SaaS",
    year: "2026",

    shortDescription:
      "A multi-tenant issue tracking platform with real-time collaboration and workspace-scoped data isolation.",

    description:
      "Flowboard is a full-stack issue tracking application designed around multi-tenant architecture, real-time synchronization, and strict workspace-level data isolation.",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Socket.io",
    ],

    media: [
      {
        type: "image",
        src: "/images/projects/flowboard/cover.png",
        alt: "Flowboard Northstar Platform project management dashboard",
        label: "Issue management",
        fit: "contain",
      },
      {
        type: "image",
        src: "/images/projects/flowboard/workspaces.png",
        alt: "Flowboard workspace selection interface",
        label: "Multi-workspace architecture",
        fit: "contain",
      },
      {
        type: "image",
        src: "/images/projects/flowboard/invite.png",
        alt: "Flowboard teammate invitation workflow",
        label: "Workspace collaboration",
        fit: "contain",
      },
    ],

    featured: true,

    metrics: [
      {
        value: "Real-time",
        label: "workspace updates",
      },
      {
        value: "Multi-tenant",
        label: "data architecture",
      },
    ],

    links: [
      {
        label: "Live Site",
        href: "https://flowboard-two-zeta.vercel.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/jbarone96/Flowboard",
      },
    ],

    sections: [
      {
        title: "Overview",
        content: [
          "Flowboard is a multi-tenant issue tracking platform built to explore the architectural challenges behind collaborative SaaS applications.",
        ],
      },
      {
        title: "Multi-Tenant Architecture",
        content: [
          "Workspaces act as isolated tenant boundaries throughout the application. Data access is scoped to the active workspace so users only interact with issues and resources belonging to workspaces they are authorized to access.",
        ],
      },
      {
        title: "Real-Time Collaboration",
        content: [
          "Flowboard uses Socket.io to synchronize issue changes between connected clients. Workspace-specific rooms keep real-time events scoped to the correct tenant rather than broadcasting updates across the application.",
        ],
      },
      {
        title: "Data Isolation",
        content: [
          "Tenant isolation is enforced throughout the data layer by including workspace context in application queries, preventing data from one workspace from leaking into another.",
        ],
      },
    ],
  },

  {
    title: "SlotSync",
    slug: "slotsync",
    category: "Full-Stack SaaS",
    year: "2026",

    shortDescription:
      "A scheduling and payments platform built around concurrency-safe booking and database-level protection against double bookings.",

    description:
      "SlotSync is a full-stack scheduling application focused on reliable booking workflows, concurrency safety, payments, and durable data integrity.",

    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Stripe",
    ],

    media: [
      {
        type: "video",
        src: "/images/projects/slotsync/booking-flow.webm",
        poster: "/images/projects/slotsync/booking-calendar.png",
        alt: "SlotSync end-to-end booking flow from availability selection through payment",
        label: "End-to-end booking flow",

        // IMPORTANT:
        // preserve the entire recorded UI
        fit: "contain",
      },
      {
        type: "image",
        src: "/images/projects/slotsync/booking-calendar.png",
        alt: "SlotSync booking calendar with selectable dates and available time slots",
        label: "Availability and scheduling",
        fit: "contain",
      },
      {
        type: "image",
        src: "/images/projects/slotsync/stripe-checkout.png",
        alt: "SlotSync Stripe Checkout payment screen in sandbox mode",
        label: "Stripe payment workflow",
        fit: "contain",
      },
      {
        type: "image",
        src: "/images/projects/slotsync/booking-dashboard.png",
        alt: "SlotSync host dashboard showing confirmed and pending bookings",
        label: "Booking management",
        fit: "contain",
      },
    ],

    featured: true,

    metrics: [
      {
        value: "DB-level",
        label: "booking protection",
      },
      {
        value: "Stripe",
        label: "payment workflow",
      },
    ],

    links: [
      {
        label: "Live Site",
        href: "https://slot-sync-phi.vercel.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/jbarone96/SlotSync",
      },
    ],

    sections: [
      {
        title: "Overview",
        content: [
          "SlotSync is a scheduling platform designed around concurrency-safe booking and reliable payment workflows.",
        ],
      },
      {
        title: "Concurrency",
        content: [
          "Booking integrity is enforced at the database layer rather than relying solely on application-level availability checks, protecting against competing requests attempting to reserve the same time slot.",
        ],
      },
      {
        title: "Payments",
        content: [
          "Stripe is integrated into the booking workflow to connect scheduling with payment processing while keeping booking state and payment state coordinated.",
        ],
      },
    ],
  },

  {
    title: "Lunaro",
    slug: "lunaro",
    category: "Native iOS App",
    year: "2026",

    shortDescription:
      "A native iOS lunar tracking app built with SwiftUI and shipped to the App Store.",

    description:
      "Lunaro is a native iOS application that surfaces current lunar conditions, moonrise and moonset times, phase information, illumination, distance, and lunar-cycle data using astronomy data APIs.",

    technologies: [
      "Swift",
      "SwiftUI",
      "Astronomy API",
    ],

    media: [
      {
        type: "image",
        src: "/images/projects/lunaro/lunar-dashboard.png",
        alt: "Lunaro iOS application showing moon phase, lunar timing, illumination, distance, and cycle information",
        label: "Lunar conditions and cycle data",
        fit: "contain",
      },
    ],

    featured: true,

    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/lunaro/id6744329460",
      },
    ],

    sections: [
      {
        title: "Overview",
        content: [
          "Lunaro began as a focused challenge: design, build, and successfully ship a complete native iOS application through the App Store release process.",
        ],
      },
      {
        title: "Native iOS",
        content: [
          "The interface was built natively with Swift and SwiftUI, presenting lunar data in a compact mobile experience designed around the current moon phase and observing conditions.",
        ],
      },
      {
        title: "Shipping",
        content: [
          "The project provided end-to-end experience taking a mobile application from concept through implementation, testing, release preparation, and publication on the App Store.",
        ],
      },
    ],
  },
];