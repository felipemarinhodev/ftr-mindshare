import { prismaClient } from "../../prisma/prisma";
import { CreateIdeaInput } from "../dtos/input/ideia.input";

export class IdeaService {
  async createIdea({ title, description }: CreateIdeaInput, authorId: string) {
    return prismaClient.idea.create({
      data: {
        title,
        description,
        authorId
      }
    })
  }
}