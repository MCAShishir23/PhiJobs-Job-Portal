import fs from "fs";

// Convert disk file to base64 data URI
export default function dataURI(file) {
  if (!file || !file.path || !file.originalname) {
    throw new Error("Invalid file object");
  }
  const extension = file.originalname.split(".").pop();
  const buffer = fs.readFileSync(file.path);
  const base64 = buffer.toString("base64");
  return `data:image/${extension};base64,${base64}`;
}
