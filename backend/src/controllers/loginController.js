import login from '../models/login.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey"; // put in .env

export async function userLogin(req, res) {
    try {
        const { email, password } = req.body;

        const user = await login.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Compare hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Incorrect password" });
        }

        // Create JWT token
        const token = jwt.sign(
            { id: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: "1h" } // token expires in 1 hour
        );

        res.status(200).json({
            message: "Login Successful",
            token,
            user: { id: user._id, email: user.email }
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: "Server error" });
    }
}


export async function newUser(req, res) {
    try {
        const { email, password } = req.body;

        console.log("REQ BODY:", req.body);
        console.log("EMAIL:", email);
        console.log("PASSWORD:", password);
        // check if email & password are present
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const existingUser = await login.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        //bcrypt usage
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new login({ email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: "Server error" });
    }
}


export async function getAllUsers(req, res) {
    try {
        const users = await login.find({}, "-password"); // exclude password
        res.status(200).json(users);
    } catch (error) {
        console.error("Get Users Error:", error);
        res.status(500).json({ message: "Server error" });
    }
}

export async function deleteUser(req, res) {
    try {
        const { id } = req.params;
        await login.findByIdAndDelete(id);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Delete User Error:", error);
        res.status(500).json({ message: "Server error" });
    }
}
