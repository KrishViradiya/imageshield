// src/components/ImageTool.tsx
"use client";

import { useState, useCallback, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  Loader2,
  Download,
  ArrowLeft,
  Image as ImageIcon,
  Settings,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import heic2any from "heic2any";
import toast from "react-hot-toast";

// Define the state for our conversion options
type Options = {
  format: "jpeg" | "png" | "webp";
  quality: number; // 0.1 to 1.0
  maxWidth: string; // max width in pixels
};

export function ImageTool() {
  // === Core State ===
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [options, setOptions] = useState<Options>({
    format: "jpeg",
    quality: 0.9,
    maxWidth: "",
  });

  // === Conversion State ===
  const [isConverting, setIsConverting] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  // === Effect to create/revoke preview URL ===
  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      setDownloadUrl(null); // Clear download link when file is cleared
      return;
    }

    // Handle HEIC preview (which can't be shown in <img> tag)
    if (file.type === "image/heic" || file.name.endsWith(".heic")) {
      const convertForPreview = async () => {
        try {
          const jpegBlob = (await heic2any({
            blob: file,
            toType: "image/jpeg",
            quality: 0.3, // Low quality just for preview
          })) as Blob;
          const url = URL.createObjectURL(jpegBlob);
          setPreviewUrl(url);
        } catch (e) {
          console.error("HEIC preview failed", e);
          setPreviewUrl(null); // Fallback
        }
      };
      convertForPreview();
    } else {
      // For normal images
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }

    // Cleanup function to free up memory
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [file]);

  // === File Drop Handler (with Smart Defaults) ===
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const droppedFile = acceptedFiles[0];
      setFile(droppedFile);
      setDownloadUrl(null); // Clear any previous download
      setOptions({ // Reset options
        format: "jpeg", // Start with a base default
        quality: 0.9,
        maxWidth: "",
      });

      // --- Smart Logic ---
      if (droppedFile.type === "image/png") {
        setOptions((prev) => ({ ...prev, format: "jpeg" }));
      } else if (droppedFile.type === "image/jpeg") {
        setOptions((prev) => ({ ...prev, format: "png" }));
      } else if (droppedFile.type === "image/webp") {
        setOptions((prev) => ({ ...prev, format: "jpeg" }));
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/webp": [".webp"],
      "image/heic": [".heic", ".heif"],
    },
    multiple: false,
  });

  // === Core Conversion Logic ===
  const convertImage = async () => {
    if (!file) return;

    setIsConverting(true);
    setDownloadUrl(null);

    try {
      let processingFile = file;

      // 1. Handle HEIC files
      if (file.type === "image/heic" || file.name.endsWith(".heic")) {
        const jpegBlob = (await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: options.quality, // Use selected quality
        })) as Blob;
        processingFile = new File(
          [jpegBlob],
          file.name.replace(/\.heic$/i, ".jpg"),
          {
            type: "image/jpeg",
          }
        );
      }

      // 2. Read the image file
      const img = new Image();
      // Use a new URL for the file to be processed, not the preview
      const imgUrl = URL.createObjectURL(processingFile); 
      img.src = imgUrl;

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = (err) => reject(err);
      });
      
      // If we converted from HEIC, the original dimensions are in the img object
      // If we are resizing *a HEIC*, we need to respect the original file's dimensions
      // not the preview's
      
      // 3. Calculate new dimensions
      let targetWidth = img.width;
      let targetHeight = img.height;
      const maxWidthNum = parseInt(options.maxWidth, 10);

      if (maxWidthNum && targetWidth > maxWidthNum) {
        const ratio = maxWidthNum / targetWidth;
        targetWidth = maxWidthNum;
        targetHeight = targetHeight * ratio;
      }

      // 4. Draw image onto canvas
      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not get canvas context");
      
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      // 5. Get new image as a Blob
      const newMimeType = `image/${options.format}`;
      const newFileBlob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, newMimeType, options.quality);
      });

      if (!newFileBlob) throw new Error("Conversion failed");

      // 6. Create download URL
      const newDownloadUrl = URL.createObjectURL(newFileBlob);
      setDownloadUrl(newDownloadUrl);
      
      URL.revokeObjectURL(imgUrl); // Free memory
      toast.success("Conversion successful!");

    } catch (err) {
      console.error("Conversion failed:", err);
      toast.error("Conversion failed. Please try another file.");
    } finally {
      setIsConverting(false);
    }
  };

  // === Reset Handler ===
  const handleReset = () => {
    setFile(null);
  };

  // === Animation Variants ===
  const panelVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -30, scale: 0.98 },
  };

  return (
    <div className="w-full max-w-4xl">
      {/* === This is the "State Machine" === */}
      <AnimatePresence mode="wait">
        {!file ? (
          // --- STATE 1: THE DROPZONE ---
          <motion.div
            key="dropzone"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div
              {...getRootProps()}
              className={`
                p-12 w-full border-4 border-dashed rounded-2xl cursor-pointer
                transition-all duration-300
                ${
                  isDragActive
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950/50"
                    : "border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600"
                }
              `}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center justify-center text-center">
                <UploadCloud className="w-16 h-16 text-gray-400 dark:text-gray-600" />
                <p className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-300">
                  Drag & drop your image here
                </p>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  or click to select a file. (HEIC, PNG, JPG, WebP)
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          // --- STATE 2: THE EDITOR PANEL ---
          <motion.div
            key="editor"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl rounded-3xl border border-gray-200/50 dark:border-gray-800/50 shadow-2xl overflow-hidden"
          >
            <div className="grid md:grid-cols-12 gap-8 p-8">
              {/* --- Left Column (Preview) --- */}
              <div className="md:col-span-5">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <ImageIcon className="w-5 h-5 mr-2 text-gray-500" />
                  Preview
                </h3>
                <div className="relative w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-900 aspect-video">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Image preview"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      Loading preview...
                    </div>
                  )}
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center justify-center w-full gap-2 px-4 py-2 mt-4 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:text-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Use Another Image
                </button>
              </div>

              {/* --- Right Column (Controls) --- */}
              <div className="md:col-span-7">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-gray-500" />
                  Conversion Settings
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Format */}
                  <div>
                    <label
                      htmlFor="format"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Convert to
                    </label>
                    <select
                      id="format"
                      name="format"
                      className="block w-full p-3 mt-1 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      value={options.format}
                      onChange={(e) =>
                        setOptions({
                          ...options,
                          format: e.target.value as Options["format"],
                        })
                      }
                    >
                      <option value="jpeg">JPEG</option>
                      <option value="png">PNG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>

                  {/* Quality */}
                  <div>
                    <label
                      htmlFor="quality"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Quality (1-100)
                    </label>
                    <input
                      type="number"
                      id="quality"
                      name="quality"
                      min="1"
                      max="100"
                      disabled={options.format === "png"}
                      className="block w-full p-3 mt-1 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg disabled:opacity-50 disabled:bg-gray-200 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      value={options.quality * 100}
                      onChange={(e) =>
                        setOptions({
                          ...options,
                          quality: parseInt(e.target.value, 10) / 100,
                        })
                      }
                    />
                    <AnimatePresence>
                      {options.format === "png" && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-2 text-xs text-gray-500 dark:text-gray-400"
                        >
                          "Quality" is for lossy formats (JPEG/WebP).
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Max Width */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="maxWidth"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                    >
                      Max Width (px)
                    </label>
                    <input
                      type="number"
                      id="maxWidth"
                      name="maxWidth"
                      placeholder="e.g., 1920 (optional)"
                      className="block w-full p-3 mt-1 text-gray-900 bg-gray-50 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      value={options.maxWidth}
                      onChange={(e) =>
                        setOptions({ ...options, maxWidth: e.target.value })
                      }
                    />
                    <AnimatePresence>
                      {options.format === "png" && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-2 text-xs text-gray-500 dark:text-gray-400"
                        >
                          To make a PNG smaller, set a "Max Width".
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* --- Action Buttons --- */}
                <div className="mt-8">
                  <button
                    onClick={convertImage}
                    disabled={isConverting}
                    className="flex items-center justify-center w-full px-6 py-4 text-lg font-semibold text-white bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isConverting ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      "Convert Image"
                    )}
                  </button>

                  {downloadUrl && (
                    <a
                      href={downloadUrl}
                      download={`${
                        file.name.split(".")[0]
                      }-converted.${options.format}`}
                      className="flex items-center justify-center w-full px-6 py-4 mt-4 text-lg font-semibold text-white bg-green-600 rounded-lg shadow-lg hover:bg-green-700 transition-all"
                    >
                      <Download className="w-6 h-6 mr-2" />
                      Download Converted Image
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}