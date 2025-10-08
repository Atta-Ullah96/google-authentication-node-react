import express from 'express';
const app = express();
import cors from 'cors';
import connectDB from './config/db.js';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
dotenv.config();


app.use(cors({
    origin: 'http://localhost:5173',
    credentials:true,
}));

connectDB()


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());



// google auth routes
import authRoutes from './routes/auth.js';
app.use('/api/auth', authRoutes);

// user apis 
import userRoutes from './routes/user.js';
app.use('/user', userRoutes);


import notesRoutes from './routes/notes.js';
app.use('/notes' , notesRoutes)


import adminRoute from './routes/admin.js'
app.use('/admin' , adminRoute)



app.listen(5000, () => {
    console.log('Server is running on port 5000');
});

