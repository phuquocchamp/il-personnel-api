import multer from "multer";
import multerS3 from "multer-s3";

let upload: multer.Multer | null = null;

const getUploadMiddleware = (): multer.Multer => {
  if (!upload) {
    const bucketName = process.env.AWS_BUCKET_NAME;
    if (!bucketName) {
      throw new Error("AWS_BUCKET_NAME is not set in environment variables");
    }

    const { s3 } = require("../config/s3");

    upload = multer({
      storage: multerS3({
        s3,
        bucket: bucketName,

        key: (req, file, cb) => {
          cb(null, `avatars/${Date.now()}-${file.originalname}`);
        },
      })
    });
  }
  return upload;
};

// Middleware to upload a single file to S3
export const uploadSingle = (fieldName: string = "avatar") => {
  return (req: any, res: any, next: any) => {
    const uploadMiddleware = getUploadMiddleware();
    uploadMiddleware.single(fieldName)(req, res, next);
  };
};

