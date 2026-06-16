# Frontend Technical Challenge - Task Manager

## Overview

This project is a technical assessment developed with React, JavaScript, and CSS.

The application consumes data from a public API and provides a simple task management interface where users can:

* View tasks
* Search tasks in real time
* Filter tasks by status
* Handle loading and error states
* Navigate a responsive interface

The objective is to demonstrate best practices in frontend development, including component-based architecture, state management, API integration, and responsive design.

---

## Technologies

* React
* JavaScript (ES6+)
* CSS3
* Fetch API
* Vite

---

## Features

### Task Listing

Displays tasks retrieved from a remote API.

Each task shows:

* Task ID
* Title
* Completion status

---

### Search Functionality

Users can search tasks dynamically by title.

The task list updates automatically as the user types.

---

### Task Filtering

Available filters:

* All
* Completed
* Pending

---

### Loading State

A loading indicator is displayed while data is being fetched.

---

### Error Handling

If the API request fails or returns an unexpected response, the application displays an appropriate error message.

---

### Responsive Design

The application adapts to different screen sizes using modern CSS techniques such as:

* Flexbox
* CSS Grid
* Media Queries

---

## API

Data is obtained from:

https://jsonplaceholder.typicode.com/todos

---

## Project Structure

src/

├── components/

│ ├── TaskList.jsx

│ ├── TaskItem.jsx

│ ├── SearchBar.jsx

│ └── FilterButtons.jsx

│

├── hooks/

│ └── useTasks.js

│

├── services/

│ └── taskService.js

│

├── styles/

│ └── main.css

│

├── App.jsx

└── main.jsx

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/task-manager.git
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

---

## Technical Decisions

### Component-Based Architecture

The application is divided into reusable components to improve maintainability and scalability.

### State Management

React hooks are used for local state management:

* useState
* useEffect

### API Integration

Data fetching is handled through asynchronous functions using:

```javascript
async/await
```

### Error Handling

The application validates:

* HTTP response status
* Network failures
* Unexpected API responses

### Performance Considerations

The project is structured to allow future optimization through:

* useMemo
* useCallback
* Custom Hooks

---

## Future Improvements

* Pagination
* Sorting
* Dark Mode
* Unit Testing
* End-to-End Testing
* API Caching
* Global State Management

---

## Author

Developed as part of a Frontend Technical Assessment using React, JavaScript, and CSS.
