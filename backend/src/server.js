import express from 'express';
import { connectDB } from './config/db.js';
import loginRoutes from './routes/loginRoutes.js';
import cors from "cors"
import  dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
})
);
app.use(express.json());

app.use( loginRoutes );

connectDB().then(() => {
    app.listen(PORT, () =>{
        console.log("Server started on port:", PORT);
    });
});