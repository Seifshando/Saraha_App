import {
  compareHash,
  ConflictException,
  decryption,
  encryption,
  generateHash,
  genrateToken,
  hashApproachEnum,
  NotFoundException,
} from "../../common/index.js";
import { create, findOne, UserModel } from "../../DB/index.js";

export const signup = async (inputs) => {
  const { username, email, password, phone } = inputs;

  const checkAccountExists = await findOne({
    model: UserModel,
    filter: { email },
    // select: "-password",
    // options: {
    //   lean: false
    // }
  });
  if (checkAccountExists) {
    throw ConflictException({ message: "Email exists" });
  }
  const user = await create({
    model: UserModel,
    data: {
      username,
      email,
      password: await generateHash({
        plainText: password,
        approach: hashApproachEnum.argon2,
      }),
      phone: await encryption(phone),
    },
  });

  // const user = await createOne({
  //   model: UserModel,
  //   data: {userName, email, password}
  // });

  return user;
};

export const login = async (inputs, issuer) => {
  const { email, password } = inputs;

  const user = await findOne({
    model: UserModel,
    filter: { email },
  });
  if (
    !user ||
    !(await compareHash({
      plainText: password,
      cipherText: user.password,
      approach: hashApproachEnum.argon2,
    }))
  ) {
    throw NotFoundException({ message: "Invalid login credentials" });
  }

  // get token
  const token = await genrateToken(user, issuer);

  console.log({token});
  

  user.set("phone", await decryption(user.phone));

  return { user, token };
};
