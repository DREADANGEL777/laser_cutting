const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`;

/**
 *
 * @param {File} file
 * @param {(progress:number)=>void} onProgress
 * @returns {Promise<Object>}
 */

export function uploadFile(file, onProgress = () => {}) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;

      const percent = Math.round((event.loaded * 100) / event.total);

      onProgress(percent);
    };

    xhr.onload = () => {
      if (xhr.status !== 200) {
        reject(new Error("Cloudinary upload failed"));
        return;
      }

      const data = JSON.parse(xhr.responseText);

      resolve({
        name: file.name,
        size: file.size,
        type: file.type,
        url: data.secure_url,
        publicId: data.public_id,
        format: data.format,
        bytes: data.bytes,
      });
    };

    xhr.onerror = () => reject(new Error("Upload error"));

    xhr.open("POST", UPLOAD_URL);

    xhr.send(formData);
  });
}

export async function uploadFiles(files, onProgress) {
  const uploaded = [];

  for (let i = 0; i < files.length; i++) {
    const result = await uploadFile(files[i], (progress) => {
      onProgress?.(i, progress);
    });

    uploaded.push(result);
  }

  return uploaded;
}