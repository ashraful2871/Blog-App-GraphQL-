import { Context } from "..";

export const User = {
  posts: async (parent: any, args: any, { prisma, userInfo }: Context) => {
    const isMyProfile = parent.id === userInfo?.id;
    if (isMyProfile) {
      const posts = await prisma.post.findMany({
        where: {
          authorId: Number(parent.id),
        },
      });
      return posts;
    } else {
      const posts = await prisma.post.findMany({
        where: {
          authorId: Number(parent.id),
          published: true,
        },
      });
      return posts;
    }
  },
};
