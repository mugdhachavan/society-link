# Hyperlocal Community Networking Web App

A responsive hyperlocal community networking web application built using **Angular** and **Angular Material**. This platform connects nearby residents, local businesses, and private society groups based on location, society, area, or neighborhood.

Unlike traditional social media platforms, this project focuses on **real-life local usefulness** such as local help, activity matching, business discovery, alerts, events, society communication, recommendations, and marketplace features.

---

## Project Overview

The platform is designed to make local living easier, safer, and more connected by bringing community interactions into one structured web application.

Users can:

* Find nearby activity partners
* Ask for local help
* Discover local shops and services
* Join private society groups
* Post local alerts
* Create and join events
* Recommend trusted local vendors
* Buy, sell, or donate items nearby
* Connect with verified residents

---

## Key Features

### 1. Authentication and Onboarding

* User registration
* Login
* Forgot password UI
* OTP verification UI
* Role selection
* Profile setup
* Interest selection
* Society joining option

### 2. Location-Based Feed

* Nearby posts
* Create local posts
* Category filters
* Like, comment, save, and report UI
* Local updates by area and society

### 3. Activity Matching

* Create activity requests
* Find nearby activity partners
* Join activity requests
* Set time, location, participants, and skill level

### 4. Local Help and Recommendations

* Ask for help
* Ask for local recommendations
* Urgency-based help requests
* Mark requests as solved
* Save useful recommendations

### 5. Local Business Discovery

* Business listing
* Business profile page
* Category and distance filters
* Ratings and reviews UI
* Offers and enquiry options
* Business owner dashboard UI

### 6. Society Groups

* Private society groups
* Join society request UI
* Society announcements
* Polls
* Complaints
* Member list
* Admin controls

### 7. Alerts and Emergency

* Create local alerts
* Alert severity levels
* Emergency alert cards
* Alert history
* Mark alerts as resolved

### 8. Events

* Create local events
* Join events
* Interested button
* Event categories
* Society, business, and public events

### 9. Marketplace

* Add marketplace items
* Buy, sell, donate, or exchange locally
* Item status management
* Chat with seller UI
* Report suspicious listings

### 10. Chat and Messaging

* One-to-one chat UI
* Business enquiry chat
* Activity-based chat
* Marketplace chat
* Unread count
* Block and report options

### 11. Notifications

* Activity request notifications
* Business enquiry notifications
* Society announcements
* Emergency alerts
* Event reminders
* Marketplace messages

### 12. Profile and Settings

* User profile
* Trust score UI
* Local reputation badges
* Privacy settings
* Skills and interests
* Account settings

### 13. Admin Panel

* Admin dashboard
* User management
* Business verification
* Society verification
* Report management
* Post moderation
* Category management
* Analytics UI

---

## User Roles

### Resident / Normal User

Residents can create posts, join activities, ask for help, participate in society groups, follow local businesses, join events, and use the local marketplace.

### Local Business Owner

Business owners can create business profiles, post offers, respond to enquiries, receive reviews, and view local engagement analytics.

### Society Admin

Society admins can manage private society groups, verify residents, create announcements, manage complaints, create polls, and moderate society discussions.

### Platform Admin

Platform admins can manage users, verify businesses and societies, moderate reports, manage categories, and control platform safety.

---

## Technology Stack

### Frontend

* Angular
* Angular Material
* TypeScript
* HTML5
* CSS3
* RxJS

### UI Components

* Angular Material Cards
* Angular Material Dialogs
* Angular Material Tables
* Angular Material Forms
* Angular Material Chips
* Angular Material Tabs
* Angular Material Sidenav
* Angular Material Icons

### Current Development Scope

This project currently focuses on the **frontend UI only**.

Backend APIs, database integration, authentication logic, real-time chat, and AI features can be added in future development phases.

---

## Project Modules

```txt
src/
 └── app/
     ├── core/
     │   ├── guards/
     │   ├── services/
     │   ├── models/
     │   └── constants/
     │
     ├── shared/
     │   ├── components/
     │   │   ├── header/
     │   │   ├── sidebar/
     │   │   ├── post-card/
     │   │   ├── business-card/
     │   │   ├── activity-card/
     │   │   ├── alert-card/
     │   │   ├── event-card/
     │   │   ├── marketplace-card/
     │   │   ├── status-chip/
     │   │   └── empty-state/
     │   ├── pipes/
     │   └── directives/
     │
     ├── layouts/
     │   ├── auth-layout/
     │   └── main-layout/
     │
     ├── features/
     │   ├── auth/
     │   ├── onboarding/
     │   ├── home-feed/
     │   ├── activities/
     │   ├── local-help/
     │   ├── businesses/
     │   ├── societies/
     │   ├── alerts/
     │   ├── events/
     │   ├── marketplace/
     │   ├── messages/
     │   ├── notifications/
     │   ├── profile/
     │   └── admin/
     │
     └── app-routing.module.ts
```

---

## Main Pages

* Landing Page
* Login Page
* Register Page
* User Onboarding Page
* Home Feed
* Activity Matching Page
* Local Help Page
* Business Listing Page
* Business Detail Page
* Society Group Page
* Alerts Page
* Events Page
* Marketplace Page
* Messages Page
* Notifications Page
* Profile Page
* Admin Dashboard

---

## UI Design Approach

The application follows a clean, modern, and trustworthy design style.

### Design Highlights

* Responsive layout
* Card-based UI
* Rounded corners
* Soft shadows
* Location chips
* Verified badges
* Category icons
* Clean typography
* Role-based navigation
* Mobile-friendly spacing

### Color Theme

```css
:root {
  --primary: #2563eb;
  --primary-dark: #1e40af;
  --secondary: #16a34a;
  --accent: #f59e0b;
  --danger: #dc2626;
  --warning: #f97316;
  --success: #22c55e;
  --bg-main: #f8fafc;
  --bg-card: #ffffff;
  --text-main: #0f172a;
  --text-muted: #64748b;
  --border: #e2e8f0;
}
```

---

## Responsive Design

The UI is designed to support multiple screen sizes.

### Supported Devices

* Desktop: 1440px and above
* Laptop: 1024px
* Tablet: 768px
* Mobile: 425px
* Mobile: 375px
* Small Mobile: 320px

### Responsive Behavior

* Desktop uses sidebar and dashboard layout
* Tablet uses collapsible sidebar
* Mobile uses drawer or bottom navigation
* Cards become single-column on mobile
* Forms become full-width on mobile
* Tables are converted or adjusted for smaller screens

---

## Installation and Setup

### Prerequisites

Make sure you have the following installed:

* Node.js
* Angular CLI
* npm

Install Angular CLI globally:

```bash
npm install -g @angular/cli
```

### Clone the Repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### Navigate to Project Folder

```bash
cd your-repository-name
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
ng serve
```

Open the project in browser:

```txt
http://localhost:4200/
```

---

## Angular Material Setup

If Angular Material is not installed, run:

```bash
ng add @angular/material
```

Recommended choices:

* Theme: Indigo/Pink or custom theme
* Typography: Yes
* Animations: Yes

---

## Development Commands

### Run Project

```bash
ng serve
```

### Build Project

```bash
ng build
```

### Generate Component

```bash
ng generate component component-name
```

### Generate Module

```bash
ng generate module module-name
```

### Generate Service

```bash
ng generate service service-name
```

---

## Future Scope

Future features can include:

* Backend API integration
* JWT authentication
* Real-time chat using Socket.io
* Google Maps or Leaflet integration
* Push notifications
* AI-based feed personalization
* AI spam and fake post detection
* Trust score calculation
* Payment gateway for business promotions
* Premium business listing
* Society maintenance complaint tracker
* PWA support
* Mobile app version
* Multilingual support
* Emergency SOS feature

---

## Monetization Possibilities

* Premium business listing
* Sponsored local posts
* Society management subscription
* Local service commission
* Event promotion
* Verified business badge fee

---

## Project Status

Frontend UI development is in progress.

Current focus:

* Angular component structure
* Responsive UI
* Angular Material integration
* Mock data-based frontend flow
* Role-based layouts

---

## Author

**Mugdha Chavan**

GitHub: [mugdhachavan](https://github.com/mugdhachavan)

LinkedIn: [Mugdha Chavan](https://www.linkedin.com/in/mugdha-chavan-b49417257/)

---

## License

This project is created for learning, portfolio, and development purposes.
