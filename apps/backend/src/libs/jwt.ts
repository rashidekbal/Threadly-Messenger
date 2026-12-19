import jwt, {
  type Secret,
  type SignOptions,
  type VerifyCallback,
} from "jsonwebtoken";

export default class JwtLib {
  static signJwt = (
    payload: string | object | Buffer,
    secret: Secret,
    ttl: SignOptions["expiresIn"],
  ): string => jwt.sign(payload, secret, { expiresIn: ttl });

  static jwtVerify = (
    token: string,
    secret: Secret,
    callback: VerifyCallback,
  ): void => {
    jwt.verify(token, secret, callback);
  };
}
