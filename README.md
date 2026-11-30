# Jordan Barone — Portfolio

Personal engineering portfolio showcasing selected full-stack, frontend, and product development work.

The site focuses on production experience, technical capabilities, and case studies for applications I've designed, built, and shipped.

## Live Site

[jordanbarone.dev](https://www.jordanbarone.dev)

## Featured Work

### Flowboard

A multi-tenant issue tracking platform built around real-time collaboration and workspace-level data isolation.

**Stack:** React, TypeScript, Node.js, Express, PostgreSQL, Socket.io

Key engineering areas:

- Multi-tenant workspace architecture
- Workspace-scoped data isolation
- Real-time synchronization with Socket.io
- Collaborative issue management
- Role-based workspace workflows

### SlotSync

A scheduling and payments platform designed around reliable booking workflows and concurrency-safe reservation handling.

**Stack:** React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Stripe

Key engineering areas:

- Database-level protection against double bookings
- Availability and scheduling workflows
- Stripe payment integration
- Persistent booking state
- Host booking management

### AstroRadar

A cross-platform dark-sky planning app for astrophotographers, built with React Native and Expo.

**Stack:** React Native, Expo, TypeScript, RevenueCat

AstroRadar helps astrophotographers and stargazers plan their next session by surfacing:

- Real-time light pollution mapping using NASA satellite data (VIIRS / Black Marble)
- Bortle class ratings for any location
- Dark-sky site search, comparison, and saved favorites
- Moon phase and sky condition alerts

The project combines an offline-capable mapping pipeline with a native mobile app, shipped to the iOS App Store with Android currently in closed testing, and uses RevenueCat to manage its Pro subscription tier.

## Portfolio Stack

The portfolio itself is built with:

- React
- TypeScript
- Vite
- Tailwind CSS
- Motion
- React Router
- Lucide

## Project Structure

```text
src/
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
├── data/
├── hooks/
├── pages/
├── types/
└── utils/

public/
├── images/
│   └── projects/
├── favicon.svg
└── resume.pdf