# Amazon FBA Profit Calculator

## Overview

This is an AI-powered Amazon FBA Profit Calculator that replicates all features of Amazon's official FBA calculator. The application provides accurate fee calculations, profit analysis, and supports multiple Amazon marketplaces. Users can input product details like selling price, cost of goods, dimensions, and weight to get comprehensive profitability metrics including net profit, profit margin, ROI, and break-even analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React hooks with TanStack React Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Charts**: Chart.js for profit visualization and analysis

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints for calculations and optimizations
- **Validation**: Zod schemas for input validation and type safety
- **Storage**: In-memory storage with interface for future database integration

### Data Storage Solutions
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined tables for users and calculations with proper relationships
- **Migrations**: Drizzle Kit for database schema management
- **Connection**: Neon Database serverless PostgreSQL (configured but using in-memory for now)

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL store support
- **User Management**: Basic user creation and authentication system
- **Data Isolation**: User-specific calculation storage and retrieval

### Core Calculation Engine
- **FBA Fee Calculator**: Implements 2025 Amazon fee structures including referral fees, fulfillment fees, and storage fees
- **Size Tier Classification**: Automatic product size categorization (Standard vs Oversize)
- **Multi-marketplace Support**: Different fee structures for various Amazon marketplaces
- **What-if Analysis**: Price optimization scenarios with profit projections

### AI Integration
- **Price Optimization**: OpenAI GPT integration for intelligent pricing recommendations
- **Market Analysis**: AI-powered competitor analysis and market trend insights
- **Recommendation Engine**: Automated suggestions for profit improvement

## External Dependencies

### Third-party Services
- **OpenAI API**: For AI-powered price optimization and market analysis using GPT models
- **Neon Database**: Serverless PostgreSQL database hosting
- **Replit**: Development environment with integrated deployment

### UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible React components
- **shadcn/ui**: Pre-styled component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **Chart.js**: Charting library for profit visualization

### Development Tools
- **Vite**: Fast build tool and development server
- **Drizzle Kit**: Database migration and schema management
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Tailwind CSS**: Utility-first CSS framework

### Additional Integrations
- **Date-fns**: Date manipulation and formatting
- **React Day Picker**: Calendar component for date selection
- **Wouter**: Minimalist routing library
- **Class Variance Authority**: Utility for managing component variants