// src/service/auth.Service.js
import prisma from "../config/prisma.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { createError } from "../error/createError.js";

// สมัครสมาชิก
export const SignUpService = async (data) => {
  const { firstName, lastName, email, password } = data;

  // เช็คว่า email นี้มีอยู่แล้วไหม
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (user) {
    // ต้อง throw ด้วย ไม่งั้นโปรแกรมจะวิ่งต่อ
    throw createError(400, "User Already exist !");
  }

  // เข้ารหัส password
  const hash = await bcrypt.hash(password, 10);

  // บันทึกลง database
  const result = await prisma.user.create({
    data: {
      firstName,
      lastName,
      email,
      passwordHash: hash,
    },
  });

  return result;
};

export const SignInService = async (data) => {
  const { email, password } = data;

  // หา user จาก email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  // ไม่บอกแยกว่า email หรือ password ผิด เพื่อความปลอดภัย
  if (!user) {
    throw createError(400, "Invalid email or password");
  }

  // เทียบ password ที่ส่งมากับ hash ใน DB
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw createError(400, "Invalid email or password");
  }

  //  สร้าง payload 
  const payload = {
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
  };

  //  สร้าง token อายุ 1 วัน
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1d", // 1 วัน
  });

  // ส่งทั้ง user + token กลับออกไปให้ controller
  return { user, token };
};
