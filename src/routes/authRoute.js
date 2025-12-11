import { signInController, signUpController } from "../controllers/auth.controller.js";
import { signInSchema, signUpSchema, validate } from "../validators/validations.js";
import express from 'express'


const authRouter = express.Router()

authRouter.post("/signup", validate(signUpSchema), signUpController);
authRouter.post("/signin", validate(signInSchema), signInController);

export default authRouter;
