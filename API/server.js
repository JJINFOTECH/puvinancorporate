const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');

const multer = require('multer');

dotenv.config();
const app = express();


// CORS Configuration
const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS.split(','),
    credentials: true,
    optionsSuccessStatus: 200,
};

//multer
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads/';
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
// const upload = multer({ storage });

// Middlewares
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use('/uploads', express.static(UPLOAD_DIR));


// Routes
app.use('/auth' , authRoutes);
app.use('/enquiry', enquiryRoutes);
app.use('/job' , jobRoutes);
app.use('/application' , applicationRoutes);



connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running on port ${process.env.PORT}`);
  });
});
