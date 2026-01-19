import { cloudinary } from "../../config/cloudinary.js";

export const uploader = async (file: File) => {
    //file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    //upload via stream
    return new Promise<string>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "dogsli" }, // Opsional: nama folder di Cloudinary
        (error, result) => {
          if (error) return reject(error);
          if (result) resolve(result.secure_url); // Kita cuma butuh URL-nya
        },
      );

      // 3. Akhiri stream dengan buffer kita
      uploadStream.end(buffer);
    });
};