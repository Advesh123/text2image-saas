import {
  registerUser,
  loginUser,
  userCredits,
  paymentRazorpay,
} from "../controllers/userController.js";
import express from "express";
import userAuth from "../middlewares/auth.js";
import { verifyRazorpay } from "../controllers/userController.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/credits", userAuth, userCredits); //post
userRouter.post("/pay-razor", userAuth, paymentRazorpay);
userRouter.post("/verify-razor", userAuth, verifyRazorpay);

export default userRouter;
//http://localhost:4000/api/user/register
//http://localhost:4000/api/user/login
