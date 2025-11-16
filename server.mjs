import dotenv from 'dotenv'
import express from 'express'
import connectDB from './config/db.mjs'

import cors from "cors";
import router from './routes/Routes.mjs';

const app = express()


app.use(express.json())
dotenv.config();
connectDB();

app.use(cors());

app.use('/api', router)




app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
