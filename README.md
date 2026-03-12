# Cypress Automation Framework | Dispatch1 & Client Portal

[![Cypress Tests](https://img.shields.io/badge/Tests-Cypress-blue)](https://www.cypress.io/) 
[![Mochawesome Report](https://img.shields.io/badge/Report-Mochawesome-orange)](https://www.npmjs.com/package/mochawesome) 
[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)

This repository contains the **Cypress automation framework** for **Dispatch1** and **Client Portal**, providing **modular, maintainable, and reliable UI regression tests**.

---

## 📁 Folder Overview

- **`e2e/`** – Contains the **master test scripts** for each platform and module:  
  - **Client Portal** – Login, Tickets, Locations  
  - **Dispatch1** – Clients, Delivery, Opportunities, Settings, Technicians, Vendors  

- **`support/`** – Contains **helper and reusable scripts** organized by module:  
  - Functions for creating, editing, and deleting clients, locations, tickets, vendors, and teams  
  - Login and authentication utilities  
  - Copilot automation helpers for AI-assisted tasks  

- **`Elements/`** – UI locators for **Page Object Model (POM)**, making maintenance easier.  
- **`fixtures/`** – Sample data and attachments for tests.  
- **`reports/`** – Mochawesome reports, screenshots, and video recordings for debugging.

---

## 🖥️ Applications Tested

1. **Dispatch1** – Platform for managing clients, vendors, technicians, tickets, delivery, and contracts.  
2. **Client Portal** – Web app for client access, reporting, ticket management, and data management.

---

## ⚙️ Framework Architecture

- **Page Object Model (POM):** Centralized locators in `Elements/` for easy updates.  
- **Modular & Reusable Scripts:** Helper functions in `support/` are imported by `e2e/` master scripts.  
- **UI Regression:** Ensures **critical workflows are always functional** after each release.  
- **Reports & Debugging:** Mochawesome reports, screenshots, and videos captured on test failures.

---

## 🛠️ Quick Setup & Commands

```bash
npm install                    # Install dependencies
npx cypress open                # Launch Cypress Test Runner (interactive)
npx cypress run                 # Run all tests (headless)
npx cypress run --spec "cypress/e2e/ClientPortal/Login/CP_LoginLogout.cy.js"  # Run specific test

Reports: Saved in cypress/reports/mochawesome-report/index.html

Screenshots & Videos: Automatically captured on failure for easier debugging.

✅ Benefits

Easy Maintenance via POM

Reusable & Modular Code

Scalable: Add new tests without breaking existing ones

Reliable Regression Testing across both Dispatch1 and Client Portal

📂 References

Cypress Official Docs

Mochawesome Reporter
