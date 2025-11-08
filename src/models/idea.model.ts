import { Field, GraphQLISODateTime, ID, ObjectType } from "type-graphql";
import { CommentModel, VoteModel, UserModel } from "./";

@ObjectType()
export class IdeaModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  title!: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date;

  @Field(() => String)
  authorId!: string;

  @Field(() => UserModel, { nullable: true })
  author?: UserModel;

  @Field(() => [CommentModel], { nullable: true })
  comments?: CommentModel[];

  @Field(() => [VoteModel], { nullable: true })
  votes?: VoteModel[];
}
