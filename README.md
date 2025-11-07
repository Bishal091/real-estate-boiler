# Real Estate Boilerplate

A full-stack MERN (MongoDB + Express + React + Node.js) boilerplate application with JWT-based authentication, ready for real estate projects.

## 🚀 Features

- **Backend**: Node.js + Express + MongoDB
- **Frontend**: React with Tailwind CSS
- **Authentication**: JWT-based login/register system
- **State Management**: React Context API
- **Routing**: React Router DOM with protected routes
- **Notifications**: React Toastify for user feedback

## 📁 Project Structure

```
realestate-boilerplate/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Auth context
│   │   └── App.jsx
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   └── server.js          # Entry point
├── .env.example           # Environment variables template
├── .gitignore
├── package.json           # Root package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd realestate-boilerplate
```

### Step 2: Install Backend Dependencies

```bash
npm install
```

This will install all backend dependencies including:
- express
- mongoose
- dotenv
- cors
- bcryptjs
- jsonwebtoken
- nodemon
- concurrently

### Step 3: Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

This will install all frontend dependencies including:
- react
- react-dom
- react-router-dom
- axios
- react-icons
- react-toastify
- tailwindcss
- postcss
- autoprefixer

### Step 4: Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_jwt_key
```

**For MongoDB Atlas:**
- Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get your connection string
- Replace `<password>` and `<dbname>` in the connection string

**For Local MongoDB:**
```env
MONGO_URI=mongodb://localhost:27017/realestate
```

**JWT Secret:**
Generate a random string for JWT_SECRET (you can use any random string):
```env
JWT_SECRET=your_super_secret_jwt_key_here
```

### Step 5: Run the Application

#### Option 1: Run Both Frontend and Backend Together

```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

#### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## 🧪 Testing the API

Once the server is running, test the API endpoint:

```bash
curl http://localhost:5000/api/test
```

Expected response:
```json
{
  "message": "API working fine!"
}
```

## 🔐 Authentication Flow

1. **Register**: User creates an account at `/register`
   - Backend hashes password with bcrypt
   - Returns JWT token
   - Token stored in localStorage

2. **Login**: User logs in at `/login`
   - Backend validates credentials
   - Returns JWT token
   - Token stored in localStorage

3. **Protected Routes**: Routes like `/` require authentication
   - Checks for valid JWT token
   - Redirects to `/login` if not authenticated

4. **Logout**: Clears token from localStorage

## 📝 API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /api/auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `GET /api/test` - Test API endpoint

## 🎨 Frontend Routes

- `/` - Home page (protected)
- `/login` - Login page
- `/register` - Registration page

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Deploy the `client/build` folder to Vercel or Netlify

3. Update the API base URL in `client/src/context/AuthContext.jsx`:
   ```javascript
   axios.defaults.baseURL = 'https://your-backend-url.com/api';
   ```

### Backend Deployment (Render/Railway)

1. Push your code to GitHub

2. Connect your repository to Render or Railway

3. Set environment variables:
   - `PORT` (usually auto-set by platform)
   - `MONGO_URI` (your MongoDB Atlas connection string)
   - `JWT_SECRET` (your secret key)

4. Deploy!

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use `0.0.0.0/0` for all IPs)
5. Get your connection string
6. Update `MONGO_URI` in your `.env` file

## 🐛 Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running (if using local MongoDB)
- Check your `MONGO_URI` in `.env`
- Verify network access in MongoDB Atlas (if using Atlas)

### Port Already in Use

- Change `PORT` in `.env` to a different port
- Or kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:5000 | xargs kill
  ```

### CORS Issues

- Ensure backend CORS is enabled (already configured)
- Check that frontend is making requests to the correct backend URL

## 📦 Dependencies

### Backend
- express - Web framework
- mongoose - MongoDB ODM
- dotenv - Environment variables
- cors - Cross-origin resource sharing
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- nodemon - Development server
- concurrently - Run multiple commands

### Frontend
- react - UI library
- react-dom - React DOM renderer
- react-router-dom - Routing
- axios - HTTP client
- react-icons - Icon library
- react-toastify - Toast notifications
- tailwindcss - CSS framework
- postcss - CSS processing
- autoprefixer - CSS vendor prefixes

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For support, email your-email@example.com or open an issue in the repository.

---

**Happy Coding! 🎉**

