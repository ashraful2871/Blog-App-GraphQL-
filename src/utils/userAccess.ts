export const accessUser = async (prisma: any, userInfo: any, args: any) => {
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
};
