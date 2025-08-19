import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoute from "./routes/user.route.js"
import cors from "cors"


const app = express();
app.use(express.json());
dotenv.config();
app.use(cors());

const PORT = process.env.LOCAL_PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

try {
    mongoose.connect(MONGODB_URI).then(console.log("MongoDB Connectec Successfully"));
} catch (error) {
    console.log(error);
}


app.get('/', (req, res) => {
    res.send("Hello Ayush");
})


app.use("/user", userRoute);

app.listen(PORT, () => {
    console.log(`ChatApp is running at the port ${PORT}`);
})