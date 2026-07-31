import { Context } from "..";

export const Post = {
  author: async (parent: any, args: any, { prisma }: Context) => {
    console.log(parent);
    return await prisma.user.findUnique({
      where: {
        id: Number(parent.userId),
      },
    });
  },
};
