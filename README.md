# VitalizeMe - Personalized Nutrition and Fitness Analytics Dashboard

VitalizeMe is a comprehensive full-stack web application that provides personalized nutrition and fitness recommendations based on user data and scientific research. The dashboard offers a user-friendly interface for tracking meals, workouts, and progress toward health goals.

![VitalizeMe Dashboard](https://via.placeholder.com/800x400?text=VitalizeMe+Dashboard)

## Features

- **User Authentication**: Secure login and registration system with JWT
- **Personalized Dashboard**: Overview of nutrition, fitness, and health metrics
- **Nutrition Tracking**: Log meals and track macronutrient intake
- **Fitness Tracking**: Record workouts and monitor physical activity
- **Goal Setting**: Set and track progress toward health and fitness goals
- **Data Visualization**: Interactive charts and graphs for data analysis
- **Meal Planning**: Generate personalized meal plans based on dietary preferences and goals
- **Workout Planning**: Create customized workout routines based on fitness level and goals
- **Responsive Design**: Accessible on all devices (desktop, tablet, mobile)

## Unique Features

- **AI Recommendation Engine**: Personalized health and fitness recommendations based on your data and goals, with actionable insights and prioritized suggestions
- **Biometric Analysis**: Advanced visualization of your health metrics with a proprietary "Vitality Score" that aggregates multiple health indicators
- **Social Accountability System**: Connect with accountability buddies, join challenges, and share achievements to stay motivated
- **Personalized Meal Generator**: AI-powered meal suggestions tailored to your nutritional needs, preferences, and dietary restrictions

## Technology Stack

### Frontend
- **React.js**: UI library for building the user interface
- **Material-UI**: Component library for modern, responsive design
- **Chart.js**: Data visualization library for interactive charts
- **React Router**: Navigation and routing
- **Axios**: HTTP client for API requests
- **Context API**: State management

### Backend
- **Node.js**: JavaScript runtime environment
- **Express**: Web application framework
- **MongoDB**: NoSQL database for storing user data
- **Mongoose**: MongoDB object modeling
- **JWT**: Authentication using JSON Web Tokens
- **bcrypt.js**: Password hashing for security

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/vitalizeme.git
   cd vitalizeme
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Install backend dependencies:
   ```bash
   cd server
   npm install
   cd ..
   ```

4. Create environment variables:
   - Copy `.env.example` to `.env` in the root directory
   - Update the MongoDB connection string and JWT secret

5. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

6. In a new terminal, start the frontend development server:
   ```bash
   npm start
   ```

7. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
vitalizeme/
├── public/                 # Public assets
├── server/                 # Backend server
│   ├── config/             # Configuration files
│   ├── middleware/         # Express middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── index.js            # Server entry point
│   └── package.json        # Backend dependencies
├── src/                    # Frontend source files
│   ├── components/         # Reusable components
│   │   ├── features/       # Feature components
│   │   └── layout/         # Layout components
│   ├── context/            # React Context providers
│   ├── pages/              # Page components
│   ├── utils/              # Utility functions
│   ├── App.js              # Main App component
│   └── index.js            # Frontend entry point
├── .env.example            # Example environment variables
├── .gitignore              # Git ignore file
├── package.json            # Frontend dependencies
└── README.md               # Project documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user profile

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/password` - Update password

### Nutrition
- `GET /api/nutrition` - Get all nutrition entries
- `POST /api/nutrition` - Create a new nutrition entry
- `GET /api/nutrition/:id` - Get a specific nutrition entry
- `PUT /api/nutrition/:id` - Update a nutrition entry
- `DELETE /api/nutrition/:id` - Delete a nutrition entry

### Fitness
- `GET /api/fitness` - Get all workout entries
- `POST /api/fitness` - Create a new workout entry
- `GET /api/fitness/:id` - Get a specific workout entry
- `PUT /api/fitness/:id` - Update a workout entry
- `DELETE /api/fitness/:id` - Delete a workout entry

## Deployment

### Frontend Deployment (Vercel/Netlify)
1. Connect your GitHub repository to Vercel or Netlify
2. Configure the build settings:
   - Build command: `npm run build`
   - Output directory: `build`
3. Add environment variables in the platform settings

### Backend Deployment (Heroku)
1. Create a new Heroku app
2. Connect your GitHub repository
3. Add environment variables in Heroku settings
4. Deploy the application

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [Material-UI](https://mui.com/)
- [Chart.js](https://www.chartjs.org/)
- [React Router](https://reactrouter.com/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [JWT](https://jwt.io/)