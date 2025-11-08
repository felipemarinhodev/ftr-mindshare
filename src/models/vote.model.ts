import { Field, GraphQLISODateTime, ID, ObjectType } from "type-graphql";
import { UserModel } from "./user.model";
import { IdeaModel } from "./idea.model";

@ObjectType()
export class VoteModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  userId!: string;

  @Field(() => Number, { nullable: true })
  countVotes?: number;

  @Field(() => String)
  ideaId!: string;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;

  @Field(() => UserModel, { nullable: true })
  user?: UserModel;

  @Field(() => IdeaModel, { nullable: true })
  idea?: IdeaModel;
}
