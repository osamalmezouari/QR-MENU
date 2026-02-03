/**
 * Client-side utilities for image uploads
 *
 * These utilities work with the tRPC uploadImage mutation to handle
 * image uploads without importing sharp on the client side.
 */

/**
 * Convert a File/Blob to a base64 data URL string
 *
 * @param file - The file to convert
 * @returns Promise that resolves to base64 data URL string
 */
export const fileToBase64 = (file: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to read file as base64"));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
};
