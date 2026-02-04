# Modern Enterprise API - Node.js & Express

## Overview
A high-performance REST API designed to mirror enterprise business logic using the Node.js ecosystem. This project focuses on asynchronous request handling and modular JavaScript architecture.

## Technical Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database Library:** `sync-mysql` (DataLayer integration)
* **Formatting:** `date-fns`

## Project Structure
* `service/`: Modular Express Routers for clean endpoint definition.
* `business/`: Dedicated business logic classes that abstract validation away from the routes.
* `companydata/`: Local module integration for data persistence.

## Highlights
* **Modular Routing:** Clean separation of `department`, `employee`, and `timecard` routes.
* **Business Rules Engine:** Strict server-side validation of dates and organizational constraints.
* **Dependency Management:** Custom local module linking via `npm`.