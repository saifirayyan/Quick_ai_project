import express from 'express';
import cors from 'cors';
import "dotenv/config";
import { clerkMiddleware, requireAuth } from '@clerk/express';
import aiRoutes from './routes/ai.route.js';
import userRoutes from './routes/user.route.js';
import connectCloudinary from './config/cloudinary.js';
const app = express();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

await connectCloudinary();

app.get('/', (req, res) => {
  res.send('server is running');
});

app.use(requireAuth());

app.use('/api/ai', aiRoutes);
app.use('/api/user', userRoutes); 

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});