import { SignOptions } from "jsonwebtoken";

interface IAuthConfig {
  jwt: {
    secret: string;
    expiresIn: SignOptions["expiresIn"];
  };
}

const auth: IAuthConfig = {
  jwt: {
    secret: process.env.JWT_SECRET || "erp-secret",
    expiresIn: "1d",
  },
};

export default auth;