import "dotenv/config";

class EnvHelper {
  static getJwtSecret = (): string => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET environment variable is not set");
    }
    return secret;
  };
}

export default EnvHelper;
