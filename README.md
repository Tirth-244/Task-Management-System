# TaskFlow

A production-ready Task Management Application built with modern web technologies, focused on scalability, performance, and exceptional user experience.

## Overview

TaskFlow enables users to efficiently manage tasks through a clean and intuitive interface. The application supports task creation, editing, deletion, completion tracking, advanced filtering, and business-rule validation while maintaining a responsive and accessible user experience.

## Features

* Task Creation, Editing, and Deletion
* Task Completion Workflow
* Priority Management (High, Medium, Low)
* Status Tracking (Pending, Completed)
* Filter by Priority and Status
* Real-time Search
* Form Validation with User-Friendly Feedback
* Responsive Design Across Devices
* Dark Mode Support
* RESTful API Architecture
* Scalable Component-Based Frontend

## Business Logic

To ensure task quality and consistency, a task cannot be marked as completed when:

* Due Date is not provided
* Description contains fewer than 20 characters

Validation feedback is presented clearly to users through the interface.

## Technology Stack

### Frontend

* Next.js
* TypeScript
* Tailwind CSS
* React Hook Form
* Zod
* Framer Motion

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Architecture Highlights

* Type-Safe Development with TypeScript
* Reusable and Maintainable Component Structure
* RESTful API Design
* Server-Side Validation
* Centralized Error Handling
* Responsive and Accessible UI
* Clean Code and Scalable Folder Structure

## Getting Started

```bash
git clone <repository-url>

npm install

npm run dev
```

## Author

**Tirth Raval**

Designed and developed following modern software engineering practices with a strong focus on maintainability, performance, and user experience.
