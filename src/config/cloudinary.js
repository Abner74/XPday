// Config de upload de imagens
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// uploadFile: aceita caminho local ou buffer (para uso futuro)
export const uploadImage = async (filePath, options = {}) => {
  try {
    const res = await cloudinary.uploader.upload(filePath, {
      folder: options.folder || "xpday",
      resource_type: options.resource_type || "image",
      use_filename: true,
      unique_filename: true,
      overwrite: false,
      ...options,
    });
    return res; // contém url, public_id...
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    throw err;
  }
};

export const deleteImage = async (publicId) => {
  try {
    const res = await cloudinary.uploader.destroy(publicId);
    return res;
  } catch (err) {
    console.error("Cloudinary delete error:", err);
    throw err;
  }
};

export default cloudinary;
