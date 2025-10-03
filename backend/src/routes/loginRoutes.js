import express from "express";   
import { newUser, userLogin, getAllUsers, deleteUser } from "../controllers/loginController.js";
import {verifyToken} from "../middleware/authmiddleware.js";

const router = express.Router();

//public routes
router.post("/register", newUser);
router.post("/", userLogin);

//protected routes
router.get("/all", verifyToken, getAllUsers);
router.delete("/:id", verifyToken, deleteUser);

export default router;