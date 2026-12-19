import "dotenv/config";

class EnvHelper {
  static getJwtSecret = (): string => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET environment variable is not set");
    }
    return secret;
  };
  static getcloudinaryApiKey=()=>{
    const secret = process.env.CLOUDINARY_API_KEY;
    if (!secret) {
      throw new Error("CLOUDINARY_API_KEY environment variable is not set");
    }
    return secret;
  }
   static getCloudinaryCloudName=()=>{
    const secret = process.env.CLOUDINARY_CLOUD_NAME;
    if (!secret) {
      throw new Error("CLOUDINARY_CLOUD_NAME environment variable is not set");
    }
    return secret;
  }
  static getCloudinarySecretKey=()=>{
    const secret = process.env.CLOUDINARY_SECRET_KEY;
    if (!secret) {
      throw new Error("CLOUDINARY_SECRET_KEY environment variable is not set");
    }
    return secret;
  }
}

export default EnvHelper;
