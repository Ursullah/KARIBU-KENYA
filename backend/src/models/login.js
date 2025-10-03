import mongoose from "mongoose";

const loginSchema = new mongoose.Schema({
    username: {
        type: String, 
        required: true,
        unique: true
    },
    email: {
        type: String, 
        required: true,
        unique: true
    },

    password: {
        type: String, 
        required: true
    }
});

const login = mongoose.model("Login", loginSchema);

export default login;

// Example function to prompt user to change password

// export const changePassword = async (req, res) => {
//     const { email, oldPassword, newPassword } = req.body;

//     try {
//         const user = await Login.findOne({ email });
//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         if (user.password !== oldPassword) {
//             return res.status(401).json({ message: "Incorrect current password" });
//         }
//         user.password = newPassword;
//         await user.save();
//         res.status(200).json({ message: "Password changed successfully" });
//     } catch (error) {
//         res.status(500).json({ message: "Server error" });
//     }
// };
