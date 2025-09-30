# Imagine AI - Text to Image Generator

A full-stack web application that generates AI images from text prompts using ClipDrop API.

## Features

- 🎨 Generate images from text descriptions
- 🔐 User authentication (register/login)
- 💳 Credit-based payment system with Razorpay
- 📱 Responsive design
- ⚡ Real-time credit updates

## Tech Stack

**Frontend:** React.js, Vite, Framer Motion  
**Backend:** Node.js, Express.js, MongoDB  
**APIs:** ClipDrop AI, Razorpay Payments

## Quick Start

### Prerequisites

- Node.js (v14+)
- MongoDB database
- ClipDrop API key
- Razorpay account (for payments)

### Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd imagine
```

2. Install server dependencies

```bash
cd server
npm install
```

3. Install client dependencies

```bash
cd ../client
npm install
```

4. Set up environment variables

Create `.env` file in the `server` directory:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIPDROP_API=your_clipdrop_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CURRENCY=INR
```

Create `.env` file in the `client` directory:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### Running the Application

1. Start the server

```bash
cd server
npm run server
```

2. Start the client (in a new terminal)

```bash
cd client
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

## Project Structure

```
imagine/
├── client/          # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/          # Node.js backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── package.json
└── README.md
```

## API Endpoints

- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `POST /api/user/credits` - Get user credits
- `POST /api/user/pay-razor` - Create payment order
- `POST /api/image/generateImage` - Generate AI image

## License

MIT License
