import jwt from "jsonwebtoken";
import {
  SYSTEM_TOKEN_SECRET_KEY,
  USER_TOKEN_SECRET_KEY,
} from "../../../../config/config.service.js";
import {
  NotFoundException,
  UnauthorizedException,
} from "../response/error.response.js";
import { RoleEnum } from "../../enum/security.enum.js";

export const genrateToken = async (user, issuer) => {
  const payload = {
    UserID: user._id,
  };

  let signature = undefined;
  let audience = "User";
  switch (user.role) {
    case RoleEnum.Admin:
      signature = SYSTEM_TOKEN_SECRET_KEY;
      audience = "System";
      break;

    default:
      signature = USER_TOKEN_SECRET_KEY;
      audience = "User";
      break;
  }

  return jwt.sign(payload, signature, {
    issuer,
    audience,
  });
};

export const verifyToken = async (headers) => {
  const authHeader = headers.authorization;

  if (!authHeader) {
    throw UnauthorizedException({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    throw NotFoundException({ message: "Invalid token format" });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, USER_TOKEN_SECRET_KEY);
  } catch (error) {
    throw UnauthorizedException({ message: "Invalid or expired token" });
  }

  const userId = decoded.UserID;

  return userId;
};
