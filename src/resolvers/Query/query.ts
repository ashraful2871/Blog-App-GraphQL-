import { Context } from "../..";

export const Query = {
  me: async (parent: any, args: any, { prisma, userInfo }: Context) => {
    if (!userInfo) return null;

    return await prisma.user.findUnique({
      where: { id: userInfo.id },
    });
  },
  users: async (parent: any, args: any, { prisma }: any) => {
    return await prisma.user.findMany();
  },
  profile: async (parent: any, args: any, { prisma, userInfo }: Context) => {
    return await prisma.profile.findUnique({
      where: {
        userId: Number(args.userId),
      },
    });
  },
  posts: async (parent: any, args: any, { prisma }: Context) => {
    return await prisma.post.findMany({
      where: {
        published: true,
      },
      orderBy: [
        {
          createdAt: "desc",
        },
      ],
    });
  },
};
