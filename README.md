# Personal Expense Tracker

## 1. Project Overview

The Personal Expense Tracker is a full-stack web application designed to help individuals manage their daily expenses, monitor their spending habits, and maintain better control over their monthly budget.

The application provides a centralized platform where users can record their expenses, organize transactions into different categories, and analyze their spending patterns. It aims to make personal financial management simple, organized, and accessible.

The system allows users to manage expense records through an interactive dashboard. Users can add new expenses, view previously recorded transactions, update existing records, and delete unwanted expenses.

The application also provides searching and filtering capabilities to help users quickly find specific transactions based on expense titles, categories, and dates.

A monthly budget feature helps users monitor their spending against a predefined budget and understand how much money remains available.

### 1.1 Problem Statement

Managing daily expenses manually can be difficult, especially when users make multiple transactions across different categories.

Without a proper tracking system, users may:
- Lose track of their daily spending.
- Find it difficult to identify where their money is going.
- Exceed their monthly spending budget.
- Spend additional time maintaining expense records.
- Struggle to analyze their spending patterns.

The Personal Expense Tracker addresses these problems by providing a simple digital solution for recording, organizing, and monitoring expenses.

### 1.2 Project Objectives

The main objectives of this application are:

- Develop a simple and user-friendly expense management system.
- Allow users to add, view, edit, and delete expense records.
- Organize expenses using predefined categories.
- Provide search and filtering functionality.
- Calculate total spending and category-wise expenses.
- Help users monitor their monthly budget.
- Display remaining budget and spending warnings.
- Store expense information permanently in a MySQL database.
- Provide a responsive interface for desktop and mobile devices.

### 1.3 Target Users

The application is primarily designed for:

- College students managing limited monthly budgets.
- Individuals who want to track daily expenses.
- Working professionals monitoring personal spending.
- Users who want a simple way to organize their financial records.

### 1.4 Core Application Functionality

**Expense Management**

Users can create and maintain expense records containing:
- Expense title
- Amount
- Category
- Expense date
- Optional description

**Expense Categorization**

Expenses can be organized into the following predefined categories:

- Food
- Travel
- Shopping
- Bills
- Entertainment
- Others

**Expense Summary**

The application is designed to provide:
- Total amount spent.
- Total number of expenses.
- Category-wise spending.
- Highest spending category.

**Search and Filtering**

Users can search expenses by title and filter transactions by category or date range.

**Monthly Budget Management**

Users can define a monthly spending budget, monitor total expenses, view their remaining budget, and receive a warning when spending exceeds the budget.

### 1.5 Technology Architecture

The application follows a full-stack architecture with three main layers:

1. **Frontend Layer:** React.js provides the user interface and handles user interactions.
2. **Backend Layer:** Java and Spring Boot handle business logic and REST API requests.
3. **Database Layer:** MySQL stores expense records and maintains persistent application data.

The frontend communicates with the backend through REST APIs. The backend interacts with the MySQL database to perform create, read, update, and delete operations.

### 1.6 Expected Outcome

The expected outcome is a functional and easy-to-use expense management application that reduces manual effort, improves expense tracking, and helps users make better decisions about their monthly spending.

The project also demonstrates the practical implementation of frontend development, backend API development, database integration, and full-stack application architecture.