"use client"

import { CldUploadWidget } from "next-cloudinary"

export default function TestCloudinaryPage() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Cloudinary Upload Test</h1>

      <div className="mt-6">
        <CldUploadWidget
          uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
     onSuccess={(result) => {
  console.log("Full Cloudinary result:", result)

  if (
    result.event === "success" &&
    typeof result.info === "object" &&
    "secure_url" in result.info
  ) {
    console.log("Uploaded image URL:", result.info.secure_url)
    alert("Image uploaded successfully!")
  }
}}
        >
          {({ open }) => (
            <button
              type="button"
              onClick={() => open()}
              className="rounded-lg bg-black px-5 py-3 text-white"
            >
              Upload Image
            </button>
          )}
        </CldUploadWidget>
      </div>
    </main>
  )
}