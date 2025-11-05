// src/app/ImageConverter.tsx
"use client";

import { useState, useEffect } from "react";
import { Download, Loader2 } from "lucide-react";
import heic2any from "heic2any";

// Define the props this component will accept
type ImageConverterProps = {
  file: File;
};

// Define the state for our conversion options
type Options = {
  format: "jpeg" | "png" | "webp";
  quality: number; // 0.1 to 1.0
  maxWidth: string; // max width in pixels
};

export function ImageConverter({ file }: ImageConverterProps) {
  // State for the user's settings
  const [options, setOptions] = useState<Options>({
    format: "jpeg",
    quality: 0.9,
    maxWidth: "",
  });

  // State for the conversion process
  const [isConverting, setIsConverting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  // This effect resets the component if the user drops a new file
  useEffect(() => {
    setIsConverting(false);
    setDownloadUrl(null);
  }, [file]);

  /**
   * The Core Conversion Logic
   */
  const convertImage = async () => {
    setIsConverting(true);
    setDownloadUrl(null);

    try {
      let processingFile = file;

      // 1. Handle HEIC files first (convert to JPEG)
      if (file.type === "image/heic") {
        const jpegBlob = (await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.9,
        })) as Blob;
        processingFile = new File([jpegBlob], file.name.replace(/\.heic$/i, ".jpg"), {
          type: "image/jpeg",
        });
      }

      // 2. Read the image file
      const img = new Image();
      const imgUrl = URL.createObjectURL(processingFile);
      img.src = imgUrl;

      // Wait for the image to load
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = (err) => reject(err);
      });

      // 3. Calculate new dimensions
      let targetWidth = img.width;
      let targetHeight = img.height;
      const maxWidthNum = parseInt(options.maxWidth, 10);

      if (maxWidthNum && targetWidth > maxWidthNum) {
        const ratio = maxWidthNum / targetWidth;
        targetWidth = maxWidthNum;
        targetHeight = targetHeight * ratio;
      }

      // 4. Draw image onto an in-memory canvas
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not get canvas context");

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      // 5. Get the new image as a Blob from the canvas
      const newMimeType = `image/${options.format}`;
      const newFileBlob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, newMimeType, options.quality);
      });

      if (!newFileBlob) throw new Error("Conversion failed");

      // 6. Create a download URL for the new image blob
      const newDownloadUrl = URL.createObjectURL(newFileBlob);
      setDownloadUrl(newDownloadUrl);

      // Revoke the original object URL to free up memory
      URL.revokeObjectURL(imgUrl);

    } catch (err) {
      console.error("Conversion failed:", err);
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="w-full p-8 mt-8 bg-white border border-gray-200 rounded-2xl shadow-lg dark:bg-gray-800 dark:border-gray-700">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
        Convert Your Image
      </h3>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Your file stays on your device. 100% private.
      </p>

      {/* === Options Form === */}
      <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-3">
        {/* Format */}
        <div>
          <label htmlFor="format" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Convert to
          </label>
          <select
            id="format"
            name="format"
            className="block w-full p-3 mt-1 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            value={options.format}
            onChange={(e) => setOptions({ ...options, format: e.target.value as Options["format"] })}
          >
            <option value="jpeg">JPEG</option>
            <option value="png">PNG</option>
            <option value="webp">WebP</option>
          </select>
        </div>

        {/* Max Width */}
        <div>
          <label htmlFor="maxWidth" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Max Width (px)
          </label>
          <input
            type="number"
            id="maxWidth"
            name="maxWidth"
            placeholder="e.g., 1920 (optional)"
            className="block w-full p-3 mt-1 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            value={options.maxWidth}
            onChange={(e) => setOptions({ ...options, maxWidth: e.target.value })}
          />
        </div>

        {/* Quality (only for JPEG/WebP) */}
        <div>
          <label htmlFor="quality" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Quality (1-100)
          </label>
          <input
            type="number"
            id="quality"
            name="quality"
            min="1"
            max="100"
            disabled={options.format === "png"}
            className="block w-full p-3 mt-1 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg disabled:opacity-50 disabled:bg-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            value={options.quality * 100}
            onChange={(e) => setOptions({ ...options, quality: parseInt(e.target.value, 10) / 100 })}
          />
        </div>
      </div>

      {/* === Convert Button === */}
      <button
        onClick={convertImage}
        disabled={isConverting}
        className="flex items-center justify-center w-full px-6 py-4 mt-8 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {isConverting ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : (
          "Convert Image"
        )}
      </button>

      {/* === Download Button === */}
      {downloadUrl && (
        <a
          href={downloadUrl}
          download={`${file.name.split('.')[0]}-converted.${options.format}`}
          className="flex items-center justify-center w-full px-6 py-4 mt-4 text-lg font-semibold text-white bg-green-600 rounded-lg shadow-lg hover:bg-green-700 transition-all"
        >
          <Download className="w-6 h-6 mr-2" />
          Download Converted Image
        </a>
      )}
    </div>
  );
}