import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import EnvHelper from "../utils/envHandler.ts";

let isConfigured = false;

function configureCloudinary() {
  if (isConfigured) return;
  cloudinary.config({
    cloud_name: EnvHelper.getCloudinaryCloudName(),
    api_key: EnvHelper.getcloudinaryApiKey(),
    api_secret: EnvHelper.getCloudinarySecretKey(),
  });
  isConfigured = true;
}

function removeTempFile(localpath: string) {
  if (fs.existsSync(localpath)) {
    try {
      fs.unlinkSync(localpath);
    } catch (unlinkError) {
      console.log(unlinkError);
    }
  }
}

async function uploadOnColudinaryviaLocalPath(
  localpath: string,
): Promise<string | null> {
  if (!localpath) return null;
  try {
    configureCloudinary();
    const response = await cloudinary.uploader.upload(localpath, {
      resource_type: "auto",
    });
    return response.secure_url || response.url.replace("http://", "https://");
  } catch (error) {
    console.log(error);
    return null;
  } finally {
    removeTempFile(localpath);
  }
}

export default uploadOnColudinaryviaLocalPath;