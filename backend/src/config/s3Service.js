import s3 from "./s3.js";

import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";

export const uploadPDFToS3 = async (file) => {

  const fileName = `${Date.now()}-${file.originalname}`;

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,

    Key: fileName,

    Body: file.buffer,

    ContentType: file.mimetype
  };

  await s3.send(new PutObjectCommand(params));

  //  File URL
  const fileUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

  return {
    fileName,
    fileUrl
  };
};
export const deletePDFfromS3 = async (key) => {

  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,

    Key: key
  };

  await s3.send(
    new DeleteObjectCommand(params)
  );
};