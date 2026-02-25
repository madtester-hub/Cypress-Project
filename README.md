**Cypress Automation Framework | Dispatch1 and Client Portal**
This repository contains automation frameworks for the Dispatch1 and Client Portal platforms.

**Applications Tested**

  **Dispatch1**: A management platform for clients, vendors, and technicians.

  **Client Portal**: A web application for data management and reporting.

**How it was built**
The framework was designed to be easy to maintain and scale. It uses the following structure to keep the code clean:

**Page Object Model (POM)**: All elements and variables are kept in separate files so they are easy to update in one place if the UI changes.

**Modular Scripts**: Separate sub scripts are created for each module to keep the logic organized.

**Reusable Components**: A main script imports sub scripts which makes the tests much faster to build and easier for others to read.

**UI Regression**: The main goal is to ensure that core workflows and features work perfectly after every update.
