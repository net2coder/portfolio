
import { storage } from '@/firebase/config';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { v4 as uuidv4 } from 'uuid';

// Upload an image to Firebase Storage
export const uploadImage = async (file: File): Promise<string> => {
  try {
    // Create a unique filename using UUID
    const fileExtension = file.name.split('.').pop();
    const fileName = `${uuidv4()}.${fileExtension}`;
    const storageRef = ref(storage, `project-images/${fileName}`);
    
    // Upload file
    await uploadBytes(storageRef, file);
    
    // Get the download URL
    const downloadUrl = await getDownloadURL(storageRef);
    
    return downloadUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw new Error('Failed to upload image. Please try again.');
  }
};

// Upload multiple images and return an array of URLs
export const uploadMultipleImages = async (files: FileList): Promise<string[]> => {
  try {
    const uploadPromises = Array.from(files).map(file => uploadImage(file));
    return Promise.all(uploadPromises);
  } catch (error) {
    console.error('Error uploading multiple images:', error);
    throw new Error('Failed to upload one or more images. Please try again.');
  }
};

// Delete an image from Firebase Storage (Note: Requires the full path or filename)
export const deleteImage = async (imageUrl: string): Promise<void> => {
  // Implementation would require extracting the file path from the URL
  // Currently, Firebase JS SDK doesn't support direct deletion by URL
  // This would need to be handled by a Cloud Function or backend service
  console.warn('Image deletion not implemented yet:', imageUrl);
};
