import { Context } from "..";

export const Profile = {
  user: async (parent: any, args: any, { prisma }: Context) => {
    console.log(args);
    return await prisma.user.findUnique({
      where: {
        id: Number(parent.userId),
      },
    });
  },
};
