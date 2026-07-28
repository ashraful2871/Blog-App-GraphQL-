import jwt from "jsonwebtoken";

const generateToken = async (jwtPaylod: { id: number; email: string }) => {
  const token = jwt.sign(jwtPaylod, process.env.JWT_SECRET as string, {
    expiresIn: "1d",
  });

  return token;
};

const verifyToken = async (token: string) => {
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET as string);
    return decodedToken as {
      userId: number;
      email: string;
    } | null;
  } catch (error) {
    return null;
  }
};

export const jwtHelper = {
  generateToken,
  verifyToken,
};
