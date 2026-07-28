export const postResolver = {
  addPost: async (parent: any, { post }: any, { prisma, userInfo }: any) => {
    if (!userInfo) {
      return {
        userError: "Unauthorized",
        post: null,
      };
    }

    if (!post.title || !post.content) {
      return {
        userInfo: "Title and Content is required",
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
  updatePost: async (parent: any, args: any, { prisma, userInfo }: any) => {
    console.log(args, userInfo);
  },
};
