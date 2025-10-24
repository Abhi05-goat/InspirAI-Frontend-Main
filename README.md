# InspirAI Dashboard - Node.js, React, Express

A modern, fully-editable AI-powered student planning dashboard built with React, Express, and Node.js.

## Project Structure

\`\`\`
inspirai-dashboard/
├── server/                 # Express backend
│   ├── server.js          # Main server file
│   ├── data/
│   │   └── sample-data.js # Sample data
│   └── package.json
├── client/                # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── styles/        # CSS files
│   │   ├── App.jsx
│   │   └── index.js
│   └── package.json
└── README.md
\`\`\`

## Setup Instructions

### Server Setup

\`\`\`bash
cd server
npm install
npm run dev
\`\`\`

Server runs on `http://localhost:5000`

### Client Setup

\`\`\`bash
cd client
npm install
npm start
\`\`\`

Client runs on `http://localhost:3000`

## Features

- Dashboard with multiple sections (motivation, ideas, trends, competitors, niches)
- Interactive mind map visualization with drag-drop and connections
- Persistent chatbot panel
- Collapsible research citations
- Responsive design with plain CSS
- API endpoints for all data

## API Endpoints

- `GET /api/dashboard` - Get all dashboard data
- `GET /api/competitors` - Get competitor analysis
- `GET /api/trends` - Get market trends
- `GET /api/niches` - Get business niches
- `POST /api/visualization/save` - Save mind map visualization
- `POST /api/chatbot/message` - Send chatbot message

## Technologies

- **Frontend**: React 18, Plain CSS
- **Backend**: Express.js, Node.js
- **Styling**: Plain CSS (no Tailwind)
- **Communication**: REST API with CORS

## Future Enhancements

- Integrate Groq API for AI-powered responses
- Connect to Supabase for data persistence
- Add user authentication
- Implement real-time updates with WebSockets
