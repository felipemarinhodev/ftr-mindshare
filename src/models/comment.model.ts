import { Field, GraphQLISODateTime, ID, ObjectType } from "type-graphql";
import { IdeaModel, UserModel } from "./";

@ObjectType()
export class CommentModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  content!: string;

  @Field(() => String)
  authorId!: string;

  @Field(() => String)
  ideaId!: string;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;
  @Field(() => GraphQLISODateTime)
  updatedAt!: Date;

  @Field(() => UserModel, { nullable: true })
  author?: UserModel;

  @Field(() => IdeaModel, { nullable: true })
  idea?: IdeaModel;
}
