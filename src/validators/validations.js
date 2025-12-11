// src/validation/authSchemas.js
import * as yup from "yup";

// password: อย่างน้อย 8 ตัว, มี ตัวเล็ก/ตัวใหญ่/ตัวเลข/อักขระพิเศษ อย่างน้อย 1
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

// 👉 สำหรับหน้า Sign In / backend login
export const signInSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Invalid username")
    .required("Invalid username"),
  password: yup
    .string()
    .required("Invalid password")
    .matches(passwordRegex, "Invalid password"),
});

// 👉 สำหรับหน้า Sign Up / backend register
export const signUpSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Invalid username")
    .required("Invalid username"),
  password: yup
    .string()
    .required("Invalid password")
    .matches(passwordRegex, "Invalid password"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Invalid confirm password")
    .required("Invalid confirm password"),
});

// 👉 middleware สำหรับใช้ใน router (Express)
export const validate = (schema) => async (req, res, next) => {
  try {
    await schema.validate(req.body, { abortEarly: false });
    next();
  } catch (error) {
    console.log(error);

    // error.errors เป็น array ของข้อความ error จาก yup
    const errMsg = (error.errors || []).map((item) => item);
    const errTxt = errMsg.join(",");

    const mereErr = new Error(errTxt);
    mereErr.statusCode = 400; // แถม statusCode ให้ errorMiddleware ใช้ได้

    next(mereErr);
  }
};
