import { verifyToken } from "../../common/index.js";
import { UserModel } from "../../DB/index.js";

export const GetUser = async (headers) => {

  const userId = await verifyToken(headers)

  const user = await UserModel.findById(userId);

  return user;
};