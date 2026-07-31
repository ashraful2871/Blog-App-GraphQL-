import { Context } from "../../index";

export const postResolver = {
  addPost: async (
    parent: any,
    { post }: any,
    { prisma, userInfo }: Context,
  ) => {
    if (!userInfo) {
      return {
        userError: "Unauthorized",
        post: null,
      };
    }
    if (!post.title || !post.content) {
      return {
        userError: "Title and Content is required",
        post: null,
      };
    }

    const newpost = await prisma.post.create({
      data: {
        title: post.title,
        content: post.content,
        authorId: userInfo.id,
      },
    });

    return {
      post: newpost,
      userError: null,
    };
  },
  updatePost: async (parent: any, args: any, { prisma, userInfo }: Context) => {
    if (!userInfo) {
      return {
        userError: "Unauthorized",
        post: null,
      };
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userInfo.id,
      },
    });

    if (!user) {
      return {
        userError: "User Not Found",
        post: null,
      };
    }
    const isPostExist = await prisma.post.findUnique({
      where: {
        id: Number(args.id),
      },
    });

    if (!isPostExist) {
      return {
        userError: "Post Not Found",
        post: null,
      };
    }

    if (isPostExist.authorId !== userInfo.id) {
      return {
        userError: "this post is not yours",
        post: null,
      };
    }

    const updatedPost = await prisma.post.update({
      where: {
        id: Number(args.id),
      },
      data: args.post,
    });

    return {
      post: updatedPost,
      userError: null,
    };
  },
};
