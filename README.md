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

### Lunaro

A native iOS lunar tracking application built and shipped through the App Store release process.

**Stack:** Swift, SwiftUI, Astronomy API

Lunaro surfaces lunar information including:

- Current moon phase
- Illumination
- Moonrise and moonset times
- Lunar distance
- Lunar cycle information

The project was built as an end-to-end exercise in taking a native mobile application from concept through implementation, testing, release preparation, and App Store publication.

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