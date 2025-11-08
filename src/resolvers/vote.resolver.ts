import { Arg, FieldResolver, Mutation, Resolver, Root } from "type-graphql";
import { User } from "../../prisma/generated/client";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IdeaModel } from "../models/idea.model";
import { UserModel } from "../models/user.model";
import { VoteModel } from "../models/vote.model";
import { IdeaService } from "../services/idea.service";
import { UserService } from "../services/user.service";
import { VoteService } from "../services/vote.service";

@Resolver(() => VoteModel)
export class VoteResolver {
  private voteService = new VoteService();
  private ideaService = new IdeaService();
  private userService = new UserService();

  @Mutation(() => Boolean)
  async toggleVote(
    @Arg("ideaId", () => String) ideaId: string,
    @GqlUser() user: User
  ): Promise<boolean> {
    return this.voteService.toggleVote(ideaId, user.id);
  }

  @FieldResolver(() => VoteModel)
  async idea(@Root() vote: VoteModel): Promise<IdeaModel> {
    return this.ideaService.findById(vote.ideaId);
  }

  @FieldResolver(() => UserModel)
  async user(@Root() vote: VoteModel): Promise<UserModel> {
    return this.userService.findById(vote.userId);
  }
}
