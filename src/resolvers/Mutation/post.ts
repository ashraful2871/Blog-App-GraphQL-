import { Context } from "../../index";
import { accessUser } from "../../utils/userAccess";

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

    const error = await accessUser(prisma, userInfo, args);
    if (error) {
      return error;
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
  deletePost: async (parent: any, args: any, { prisma, userInfo }: Context) => {
    if (!userInfo) {
      return {
        userError: "Unauthorized",
        post: null,
      };
    }

    const error = await accessUser(prisma, userInfo, args);
    if (error) {
      return error;
    }

    const deletedPost = await prisma.post.delete({
      where: {
        id: Number(args.id),
      },
    });

    return {
      post: deletedPost,
      userError: null,
    };
  },
  publishedPost: async (
    parent: any,
    args: any,
    { prisma, userInfo }: Context,
  ) => {
    if (!userInfo) {
      return {
        userError: "Unauthorized",
        post: null,
      };
    }

    const error = await accessUser(prisma, userInfo, args);
    if (error) {
      return error;
    }

    const publishedPost = await prisma.post.update({
      where: {
        id: Number(args.id),
      },
      data: {
        published: true,
      },
    });

    return {
      post: publishedPost,
      userError: null,
    };
  },
};
