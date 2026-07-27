import jwt from "jsonwebtoken";

export const jwtHelper = async (jwtPaylod: { id: number; email: string }) => {
  const token = jwt.sign(jwtPaylod, process.env.JWT_SECRET as string, {
    expiresIn: "1d",
  });

  return token;
};
