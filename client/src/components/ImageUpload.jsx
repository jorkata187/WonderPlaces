import { useState } from "react";

export default function ImageUpload({ 
    onImageUpload,
}) {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select an image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image must be smaller than 5MB.");
            return;
        }

        setError("");
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleUpload = async () => {
        if (!image) {
            setError("Please select an image first.");
            return;
        }

        setLoading(true);
        setError("");

        const formData = new FormData();

        formData.append("file", image);
        formData.append(
            "upload_preset",
            import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
        );

        try {
            const cloudName =
                import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error?.message || "Image upload failed."
                );
            }

            onImageUpload(data.secure_url);

            setImage(null);
            setPreview("");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <label className="mb-2 block font-semibold text-gray-700">
                Upload a photo
            </label>

            <input
                type="file"
                accept="image/*"
                required
                onChange={handleImageChange}
                className="w-full rounded-md bg-[#E9EFF6] p-3 placeholder:text-[#000000] cursor-pointer"
                style={{
                    boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                }}
            />

            {preview && (
                <div className="mt-4">
                    <img
                        src={preview}
                        alt="Image preview"
                        className="h-52 w-full rounded-lg object-cover"
                    />
                </div>
            )}

            {error && (
                <p className="mt-3 text-sm text-red-500">
                    {error}
                </p>
            )}

            <button
                type="button"
                onClick={handleUpload}
                disabled={!image || loading}
                className="mt-4 w-full rounded-lg bg-gradient-to-r from-[#7336FF] to-[#3269FF] py-3 font-semibold text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
                {loading ? "Uploading..." : "Upload Image"}
            </button>
        </div>
    );
}

