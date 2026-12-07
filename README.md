# Beep Jobs — Fresher-Friendly Job Search

A lightweight job discovery application that helps candidates find fresher-friendly opportunities by searching and filtering job listings based on role, location, and experience requirements.

## Project Overview

Beep Jobs is a job search application built with Python, FastAPI, HTML, CSS, and JavaScript.

The application processes a dataset of 325 job records, removes duplicate listings, normalizes city names, and provides filtering and sorting functionality through an interactive frontend.

## Features

### Backend
- Load job listings from a JSON dataset.
- Normalize city names using predefined aliases.
- Remove duplicate listings based on company, job title, and city.
- Identify fresher-friendly opportunities.
- Search jobs by city and job title.
- Filter opportunities based on experience requirements.
- Sort results by posting date and minimum experience.

### Frontend
- Responsive Beep Jobs interface.
- Search jobs by role.
- Filter jobs by city.
- Toggle fresher-friendly listings.
- Sort jobs using four sorting options:
  - Latest first
  - Oldest first
  - Experience: Low to High
  - Experience: High to Low
- Display job details and application links.
- Handle unavailable demo application links.

## Dataset Summary

| Metric | Count |
|---|---:|
| Original job records | 325 |
| Unique job listings | 231 |
| Duplicate records removed | 94 |
| Fresher-friendly listings | 164 |
| Other unique listings | 67 |

Fresher-friendly listings are defined as opportunities accepting candidates with 0–1 years of experience.

## Technology Stack

**Backend**
- Python
- FastAPI
- Uvicorn

**Frontend**
- HTML5
- CSS3
- JavaScript

**Data Processing and Testing**
- JSON
- Regular Expressions
- Pytest

## Project Structure

```text
job-feed-starter/
│
├── data/
│   └── jobs.json
│
├── jobfeed/
│   ├── __init__.py
│   └── feed.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── tests/
│   └── test_feed.py
│
├── main.py
├── README.md
├── ISSUE.md
└── requirements.txt
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd job-feed-starter
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the backend server

```bash
python -m uvicorn main:app --reload
```

The API will be available at:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### 6. Start the frontend

Open `frontend/index.html` using the VS Code Live Server extension.

The frontend connects to the backend at:

`http://127.0.0.1:8000`

Keep the backend server running while using the frontend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message and original job count |
| GET | `/health` | API health status |
| GET | `/jobs` | Retrieve job listings |
| GET | `/docs` | Interactive API documentation |

### Search Examples

Get all unique jobs:

```text
GET /jobs?fresher_only=false
```

Get fresher-friendly jobs:

```text
GET /jobs?fresher_only=true
```

Search by city:

```text
GET /jobs?city=Pune
```

Search by role:

```text
GET /jobs?q=Data%20Analyst
```

Combine filters:

```text
GET /jobs?city=Pune&q=analyst&fresher_only=true
```

## Data Processing Logic

The backend follows this processing workflow:

1. Load the original JSON dataset.
2. Normalize city names using predefined aliases.
3. Remove duplicate records using company, title, and city.
4. Identify fresher-friendly jobs using experience requirements.
5. Apply the requested search filters.
6. Return the matching listings sorted by posting date.

## Testing

Run the backend tests from the project root:

```bash
python -m pytest -v
```

The tests cover:
- City name normalization.
- Minimum experience extraction.
- Duplicate job removal.

## Notes

- The dataset contains fictional job listings provided for this project.
- Some application URLs use example.com placeholder domains and are not real application links.
- The frontend displays an alert when a demo application link is unavailable.

---

**Project:** Beep Jobs — Job Search Application  
**Status:** Completed  
**Purpose:** Engineering Assignment