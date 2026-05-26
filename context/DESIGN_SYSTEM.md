# 🎨 Installment Management System — UI/UX Design System & Feature Spec

## 🎯 Architecture Overview

This is a **high-density, data-rich enterprise application** disguised as an intuitive, easy-to-use tool. The interface must handle complex financial data, device inventory, and regulatory actions (IMEI blocking) without overwhelming the user.

### Key Visual Characteristics
*   **Color Palette:** Trustworthy and professional. Deep blues and slate grays for structure, vibrant semantic colors for status (emerald for paid, rose for overdue, amber for pending).
*   **Typography:** 'Inter' (already configured in Vite). Clean, highly legible, specifically chosen for clear numerical data representation.
*   **Layout:** Dashboard-centric. Sidebar navigation, top bar for global search and quick actions, main content area utilizing a grid system for modular widgets.
*   **Component Style:** Modern clean look. Subtle borders, distinct shadows for elevation (modals, dropdowns), rounded corners (`rounded-lg` to `rounded-xl`). Heavy use of cards to segment information.

---

## 🧩 Core Frontend Features (The "Heavy" Prototype)

To make this a "very heavy, feature-rich prototype", we must implement these distinct modules:

### 1. 📊 Executive Dashboard (The Command Center)
*   **Overview Metrics Cards:** Total active installments, overdue amount, devices sold today, blocked IMEIs.
*   **Revenue Chart:** Visualizing incoming payments vs. expected payments.
*   **Actionable Alerts Widget:** Immediate attention items (e.g., "5 customers missed payments yesterday").
*   **Recent Activity Feed:** Real-time log of sales, payments, and system actions.

### 2. 📱 Device & IMEI Management Module
*   **Inventory Grid:** Complex data table showing devices in stock, sold, and blocked.
*   **IMEI Tracking View:** A dedicated interface to enter an IMEI and see its full lifecycle (procurement -> sale -> installment status -> potential blocking).
*   **IMEI Blocking Interface:** A high-friction, secure modal (requiring confirmation) to initiate device locking for defaulted payments. Includes integration mockups for MDM (Mobile Device Management) APIs.

### 3. 👥 Customer & Installment Profiles
*   **Customer CRM View:** Profile page showing personal details, guarantor info, ID card scans, and purchase history.
*   **Installment Timeline Component:** A visual representation of the payment schedule. Green ticks for paid, red crosses for missed, gray for upcoming.
*   **Payment Modal:** Quick-action overlay to log cash/card payments against specific installments.

### 4. 🔔 Notification & Communication System
*   **Global Notification Center:** Bell icon with unread badges in the top nav. Real-time toast notifications for system events.
*   **Automated Reminder Configuration:** UI to set up SMS/WhatsApp reminder templates for 3-days before, due date, and overdue.
*   **Communication Log:** History of messages sent to a specific customer regarding their installments.

### 5. ⚙️ Settings & System Configuration
*   **Store Management:** Details of the mobile shop, branches.
*   **Installment Plans Builder:** Tool to create templates (e.g., "3-Month Plan", "6-Month Plan with 20% Down").

---

## 🧱 Key UI Components to Build First

Before building the pages, we need a robust component library based on Tailwind v4:

1.  **Data Table:** Must support sorting, filtering, pagination, and sticky headers. Crucial for IMEI and Customer lists.
2.  **Status Badges:** `Paid`, `Overdue`, `Pending`, `Blocked`, `Active`.
3.  **Stat Cards:** For dashboard metrics, supporting trend indicators (up/down arrows).
4.  **Action Modals:** Reusable dialog boxes for recording payments and blocking IMEIs.
5.  **Search & Filter Bar:** Advanced search (by Name, Phone, IMEI, Invoice ID).
6.  **Timeline/Stepper:** To visualize installment schedules.

---

## 🚀 Next Steps for Implementation

1.  **Setup the Layout Structure:** Create the Sidebar, Topbar, and Main Content area (`app/components/layout/`).
2.  **Build the Component Library:** Implement the basic UI atoms (Buttons, Inputs, Cards, Badges).
3.  **Draft the Dashboard Route (`/`):** Populate with static mock data to demonstrate the "heavy" analytical feel.
4.  **Draft the IMEI Tracking Route (`/imei`):** Implement the search and block flows.
5.  **Draft the Installments Route (`/installments`):** Build the data table and timeline view.
