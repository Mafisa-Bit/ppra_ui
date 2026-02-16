import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class fileUtilsService {

  /**
   * Converts a file to a blob URL and opens it in a new window
   * @param file - The file to convert and open
   * @param fileName - Optional file name for download
   */
  openFileInNewWindow(file: File | Blob, fileName?: string): void {
    // Create blob URL from the file
    const blobUrl = URL.createObjectURL(file);
    
    // Open in new window
    const newWindow = window.open(blobUrl, '_blank');
    
    // Clean up blob URL after window loads or after a delay
    if (newWindow) {
      newWindow.onload = () => {
        // Revoke the blob URL after a short delay to ensure it's loaded
        setTimeout(() => {
          URL.revokeObjectURL(blobUrl);
        }, 1000);
      };
    } else {
      // If popup was blocked, clean up immediately
      URL.revokeObjectURL(blobUrl);
      console.error('Failed to open new window. Please allow popups for this site.');
    }
  }

  /**
   * Downloads a file by creating a blob URL and triggering download
   * @param file - The file to download
   * @param fileName - The name for the downloaded file
   */
  downloadFile(file: File | Blob, fileName: string): void {
    const blobUrl = URL.createObjectURL(file);
    
    // Create temporary anchor element
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  }

  /**
   * Converts a base64 string to a Blob
   * @param base64 - Base64 string
   * @param contentType - MIME type of the content
   */
  base64ToBlob(base64: string, contentType: string = ''): Blob {
    const byteCharacters = atob(base64);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = new Array(slice.length);
      
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    return new Blob(byteArrays, { type: contentType });
  }

}


