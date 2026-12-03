# URL Shortener

A simple backend URL shortener built using **Node.js, Express.js and MongoDB**. It generates unique short URLs, redirects users to their original destinations, and maintains basic click analytics.

## Features

- Generate unique short URLs using Nano ID.
- Validate submitted URLs (HTTP and HTTPS).
- Store URL mappings in MongoDB using Mongoose.
- Redirect users to the original URL.
- Track visitor timestamps for each shortened URL.
- Retrieve basic click analytics.
- Handle invalid requests, missing URLs and server errors.
- Use environment variables for configuration.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| Nano ID | Short ID generation |
| dotenv | Environment variable management |

## Project Structure

```text
URLShortner/
│
├── controllers/
│   └── url.controllers.js
│
├── models/
│   └── url.models.js
│
├── routes/
│   └── url.routes.js
│
├── connection.js
├── index.js
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB installed and running locally
- Git

### 1. Clone the repository

```bash
git clone https://github.com/masterrahulnath/URL-Shortner-Mini-Project.git
```

### 2. Navigate to the project directory

```bash
cd URL-Shortner-Mini-Project
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=your_port_number
MONGO_URL=your_mongodb_database_url
```

Make sure MongoDB is running before starting the application.

### 5. Start the server

For normal execution:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The server runs on:

```text
http://localhost:8000
```

## API Endpoints

### 1. Generate a Short URL

**Endpoint:** `POST /url`

Generates a unique short ID for the submitted URL.

**Request Body:**

```json
{
  "url": "https://www.example.com"
}
```

**Successful Response:**

```json
{
  "id": "abc123xy"
}
```

**Possible Errors:**

| Status | Description |
|---|---|
| 400 | URL is missing or invalid |
| 500 | Internal server error |

### 2. Redirect to Original URL

**Endpoint:** `GET /:shortUrl`

Redirects the user to the original URL associated with the supplied short ID. Each successful lookup updates the visitor history.

**Example:**

```text
http://localhost:8000/abc123xy
```

**Possible Errors:**

| Status | Description |
|---|---|
| 404 | Short URL not found |
| 500 | Internal server error |

### 3. Get URL Analytics

**Endpoint:** `GET /url/analytics/:shortUrl`

Retrieves the total number of recorded clicks and the visitor timestamp history.

**Example:**

```text
GET http://localhost:8000/url/analytics/abc123xy
```

**Successful Response:**

```json
{
  "totalClicks": 3,
  "analytics": [
    {
      "timestamp": 1796123400000
    },
    {
      "timestamp": 1796123500000
    },
    {
      "timestamp": 1796123600000
    }
  ]
}
```

**Possible Errors:**

| Status | Description |
|---|---|
| 404 | Short URL not found |
| 500 | Internal server error |

## Latest Update: Server-Side Rendering with EJS

Added a server-rendered homepage using **EJS (Embedded JavaScript)** and Express.

### What's Added
- Created a dynamic homepage accessible at `/home`.
- Integrated EJS as the Express view engine.
- Added an HTML form to generate short URLs directly from the browser.
- Displayed the generated short URL after submission.
- Added a dynamically populated table displaying all shortened URLs.
- Included short IDs, original URLs and total click counts.
- Integrated MongoDB data fetching with EJS templates using `res.render()`.

### Implementation
- `views/home.ejs` – EJS homepage template.
- `routes/StaticPage.routes.js` – Routes for serving the static page.
- Updated the URL generation controller to render the homepage with the generated URL and updated URL records.

## Future Improvements

- User authentication and authorization.
- User-specific URL management.
- Enhanced analytics.

## Author

**Rahul Nath**

GitHub: [@masterrahulnath](https://github.com/masterrahulnath)

---

*This project was built as a backend development learning project to explore Node.js, Express.js, MongoDB, REST APIs and Git.*
