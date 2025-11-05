import { User } from "../../prisma/generated/client";
import { prismaClient } from "../../prisma/prisma";
import { RegisterInput } from "../dtos/input/auth.input";
import { hashPassword } from "../utils/hash";
import { signJwt } from "../utils/jwt";

export class AuthService {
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
