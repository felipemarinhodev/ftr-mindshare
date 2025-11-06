import { Arg, FieldResolver, Mutation, Resolver, Root } from "type-graphql";
import { User } from "../../prisma/generated/client";
import { CreateCommentInput } from "../dtos/input/comment.input";
import { GqlUser } from "../graphql/decorators/user.decorator";
import { IdeaModel } from "../models/idea.model";
import { UserModel } from "../models/user.model";
import { CommentService } from "../services/comment.service";
import { IdeaService } from "../services/idea.service";
import { UserService } from "../services/user.service";
import { CommentModel } from "./../models/comment.model";

@Resolver(() => CommentModel)
export class CommentResolver {
  private commentService = new CommentService();
  private ideaService = new IdeaService();
  private userService = new UserService();

  @Mutation(() => CommentModel)
  async createComment(
    @Arg("ideaId", () => String) ideaId: string,
    @Arg("data", () => CreateCommentInput) data: CreateCommentInput,
    @GqlUser() user: User
  ) {
    return this.commentService.create(ideaId, user.id, data);
  }

  @FieldResolver(() => IdeaModel)
  async idea(@Root() comment: CommentModel): Promise<IdeaModel> {
    return this.ideaService.findById(comment.ideaId);
  }
  @FieldResolver(() => UserModel)
  async author(@Root() comment: CommentModel): Promise<UserModel> {
    return this.userService.findUser(comment.authorId);
  }
}
