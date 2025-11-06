import { Arg, Mutation, Resolver } from "type-graphql";
import { CreateIdeaInput } from "../dtos/input/ideia.input";
import { IdeaModel } from "../models/idea.model";
import { IdeaService } from "../services/idea.service";

@Resolver(() => IdeaModel)
export class IdeaResolver {
  private ideaService = new IdeaService()

  @Mutation(() => IdeaModel)
  async createIdea(
    @Arg('data', () => CreateIdeaInput) data: CreateIdeaInput
  ): Promise<IdeaModel> {
    return this.ideaService.createIdea(data, "author-id-placeholder");
  }
}