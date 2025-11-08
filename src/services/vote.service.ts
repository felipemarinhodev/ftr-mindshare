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
}
