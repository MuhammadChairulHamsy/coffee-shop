import { cloudinary } from "../lib/cloudinary.js";

type UploadResult = {
  url: string;
  publicId: string;
};

export const uploadImageToCloudinary = async (
  buffer: Buffer,
  folder = "coffesy",
): Promise<UploadResult> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp", "svg"],
      },
      (error, result) => {
        if (error || !result) {
          return reject(error ?? new Error("Upload gagal"));
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      },
    );
    stream.end(buffer);
  });
};