# Horse Club CRM MVP

A comprehensive Customer Relationship Management system for equestrian clubs, built with React, TypeScript, and MongoDB.

## Features

- **Member Management**: Track member information, membership types, and contact details
- **Horse Inventory**: Manage horse profiles, health records, and availability
- **Booking System**: Schedule lessons, trail rides, and training sessions
- **Dashboard**: Real-time analytics and recent activity overview
- **Search & Filter**: Advanced filtering across all data types
- **Responsive Design**: Optimized for desktop and mobile devices

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons (https://lucide.dev/icons)
- Vite for development and building

### Backend
- Node.js with Express
- MongoDB with Mongoose ODM
- RESTful API architecture
- CORS enabled for cross-origin requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file in the root directory with:
```
MONGODB_URI=mongodb://localhost:27017/horse-club-crm
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
PORT=3001
```

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Seed the database with sample data:
```bash
npm run seed
```

5. Start both frontend and backend:
```bash
npm run dev:full
```

Or start them separately:
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run dev:server
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## API Endpoints

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get single member
- `POST /api/members` - Create new member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Horses
- `GET /api/horses` - Get all horses
- `GET /api/horses/:id` - Get single horse
- `POST /api/horses` - Create new horse
- `PUT /api/horses/:id` - Update horse
- `DELETE /api/horses/:id` - Delete horse

### Bookings
- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking
- `GET /api/bookings/stats/dashboard` - Get dashboard statistics

## Database Schema

### Member Model
- Personal information (name, email, phone)
- Membership details (type, status, join date)
- Experience level and medical notes
- Emergency contact information

### Horse Model
- Basic information (name, breed, age, gender, color)
- Status and experience level requirements
- Veterinary records and medical notes
- Temperament and special needs

### Booking Model
- Member and horse references
- Session details (type, date, time, duration)
- Instructor and pricing information
- Status and payment tracking

## Development

### Project Structure
```
├── src/                    # Frontend React application
│   ├── components/         # React components
│   ├── services/          # API service layer
│   └── ...
├── server/                # Backend Node.js application
│   ├── models/            # Mongoose models
│   ├── routes/            # Express routes
│   ├── config/            # Database configuration
│   └── seeders/           # Database seeding scripts
└── ...
```

### Available Scripts
- `npm run dev` - Start frontend development server
- `npm run dev:server` - Start backend server
- `npm run dev:full` - Start both frontend and backend
- `npm run seed` - Seed database with sample data
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.