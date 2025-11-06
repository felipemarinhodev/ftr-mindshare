import { prismaClient } from "../../prisma/prisma";
import { User } from "../../prisma/generated/client";
import { CreateUserInput } from "../dtos/input/user.input";

export class UserService {
  async createUser({ name, email }: CreateUserInput): Promise<User> {
    const findUser = await prismaClient.user.findUnique({
      where: { email },
    });
    if (findUser) throw new Error("User with this email already exists.");

    return prismaClient.user.create({
      data: { name, email },
    });
  }

  async findUser(id: string): Promise<User> {
    const user = await prismaClient.user.findUnique({ where: { id } });
    if (!user) {
      throw new Error("User not found");
    }

    return user;
  }
}