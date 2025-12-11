// src/controller/auth.Controller.js

import { SignInService, SignUpService } from "../service/auth.Service.js";


export const signUpController = async (req, res, next) => {
  try {
    const result = await SignUpService(req.body);

    res.status(201).json({
      message: `Sign up K.${result.firstName} Successful`,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const signInController = async (req, res, next) => {
  try {
    const { user, token } = await SignInService(req.body);

    res.status(200).json({
      message: `Sign in K.${user.firstName} Successful`,
      accessToken: token, 
      user: {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
