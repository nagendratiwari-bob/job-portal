const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const jobRoutes = require('./routes/job.routes');
const applicationRoutes = require('./routes/application.routes')



const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [

  "http://localhost:5173",
  "https://job-portal-one-sooty.vercel.app",
  process.env.CLIENT_URL,

].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/application', applicationRoutes)

module.exports = app;