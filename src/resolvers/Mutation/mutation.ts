import { jwtHelper } from "../../utils/jwtHelper";
import bcrypt from "bcryptjs";

interface userInfo {
  name: string;
  email: string;
  password: string;
  bio?: string;
}

export const Mutation = {
  signup: async (parent: any, args: userInfo, { prisma }: any) => {
    const isExist = await prisma.user.findFirst({
      where: {
        email: args.email,
      },
    });

    if (isExist) {
      return {
        userError: "User already exists!",
        token: null,
      };
    }

    const hasedPassword = await bcrypt.hash(args.password, 12);

    const newUser = await prisma.user.create({
      data: {
        name: args.name,
        email: args.email,
        password: hasedPassword,
      },
    });

    if (args.bio) {
      await prisma.profile.create({
        data: {
          bio: args.bio,
          userId: newUser.id,
        },
      });
    }
    const token = await jwtHelper.generateToken({
      id: newUser.id,
      email: newUser.email,
    });
    return {
      token,
    };
  },
  signin: async (parent: any, args: any, { prisma }: any) => {
    const user = await prisma.user.findFirst({
      where: {
        email: args.email,
      },
    });

    if (!user) {
      return {
        userError: "User not found!",
        token: null,
      };
    }

    const correctPassword = await bcrypt.compare(args.password, user.password);

    if (!correctPassword) {
      return {
        userError: "Incorrect Password!",
        token: null,
      };
    }

    const token = await jwtHelper.generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      token,
      userError: null,
    };
  },
  addPost: async (
    parent: any,
    args: { title: string; content: string },
    { prisma, userInfo }: any,
  ) => {
    if (!userInfo) {
      return {
        userError: "Unauthorized",
        post: null,
      };
    }

    if (!args.title || !args.content) {
      return {
        userInfo: "Title and Content is required",
        post: null,
      };
    }

    const newpost = await prisma.post.create({
      data: {
        title: args.title,
        content: args.content,
        authorId: userInfo.id,
      },
    });

    return {
      post: newpost,
      userError: null,
    };
  },
};
