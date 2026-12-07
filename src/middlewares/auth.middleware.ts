import { RequestHandler, Request, Response, NextFunction } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";
import { JwtPayload } from "jsonwebtoken";

const verifyToken: RequestHandler = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new Error("Access Denied! token not found!");
  }

  try {
    const decoded = jwtHelpers.verifyToken(authHeader);

    // console.log({ decoded });

    req.user = decoded as JwtPayload;
    next();
  } catch {
    throw new Error("Invalid or Expired token.");
  }
};

const authrizedRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const error = new Error("Forbidden: You dont have Access!");

      error.statusCode = 403;

      throw error;
    }

    next();
  };
};

export const authMiddleware = { verifyToken, authrizedRoles };
