import { prismaClient } from "../../prisma/prisma";

export class VoteService {
  async toggleVote(ideaId: string, userId: string) {
    const existingVote = await prismaClient.vote.findUnique({
      where: {
        userId_ideaId: {
          userId,
          ideaId,
        },
      },
    });

    if (existingVote) {
      await prismaClient.vote.delete({
        where: {
          userId_ideaId: {
            userId,
            ideaId,
          },
        },
      });
      return false;
    } else {
      await prismaClient.vote.create({
        data: {
          userId,
          ideaId,
        },
      });
      return true;
    }
  }

  async listByIdea(ideaId: string) {
    const result = await prismaClient.vote.findMany({
      where: { ideaId },
    });
    return result;
  }

  async countVotes(ideaId: string) {
    const count = await prismaClient.vote.count({
      where: { ideaId },
    });
    return count;
  }
}

