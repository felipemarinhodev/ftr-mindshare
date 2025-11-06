import { prismaClient } from "../../prisma/prisma";
import { CreateIdeaInput, UpdateIdeaInput } from "../dtos/input/ideia.input";

export class IdeaService {
  async createIdea({ title, description }: CreateIdeaInput, authorId: string) {
    return prismaClient.idea.create({
      data: {
        title,
        description,
        authorId,
      },
    });
  }

  async listIdeas() {
    return prismaClient.idea.findMany();
  }

  async deleteIdea(id: string) {
    const idea = await prismaClient.idea.findUnique({ where: { id } });
    if (!idea) throw new Error("Idea not found");
    return prismaClient.idea.delete({ where: { id } });
  }

  async updateIdea(id: string, data: UpdateIdeaInput) {
    const idea = await prismaClient.idea.findUnique({ where: { id } });

    if (!idea) throw new Error("Idea not found");

    return await prismaClient.idea.update({
      where: { id },
      data: {
        title: data.title ?? idea.title,
        description: data.description ?? idea.description,
      },
    });
  }
  async findById(id: string) {
    return prismaClient.idea.findUnique({ where: { id } });
  }
}
