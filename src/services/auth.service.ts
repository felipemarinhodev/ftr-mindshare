import { User } from "../../prisma/generated/client";
import { prismaClient } from "../../prisma/prisma";
import { LoginInput, RegisterInput } from "../dtos/input/auth.input";
import { comparePassword, hashPassword } from "../utils/hash";
import { signJwt } from "../utils/jwt";

export class AuthService {
  async login({ email, password }: LoginInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: { email },
    });
    console.log(existingUser);
    if (!existingUser) {
      throw new Error("User does not exist.");
    }

    const isCompare = await comparePassword(password, existingUser.password);
    if (!isCompare) {
      throw new Error("Invalid credentials.");
    }

    return this.generateToken(existingUser);
  }

  async register({ email, password, name }: RegisterInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: { email },
    });
    console.log(existingUser);
    if (existingUser) {
      throw new Error("User with this email already exists.");
    }

    const hash = await hashPassword(password);
    const user = await prismaClient.user.create({
      data: {
        name,
        email,
        password: hash,
      },
    });
    return this.generateToken(user);
  }

  generateToken(user: User) {
    const token = signJwt({ id: user.id, email: user.email }, "15m");
    const refreshToken = signJwt({ id: user.id, email: user.email }, "1d");
    return { token, refreshToken, user };
  }
}
