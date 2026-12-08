import { Link, useNavigate } from "react-router";
import { useActionState, useState } from "react";
import { toast } from "react-toastify";

import { useUserContext } from "../../contexts/UserContext";
import { useCreatePlace } from "../../api/placeApi";

import Footer from "../footer/Footer";
import ImageUpload from "../ImageUpload";

export default function ShareLocation() {
    const [imageUrl, setImageUrl] = useState("");
    const navigate = useNavigate();
    const { create: createPlace } = useCreatePlace();
    const { username } = useUserContext();

    const action = async (_, formData) => {
        const placeData = Object.fromEntries(formData);

        try {
            await createPlace({ ...placeData, image: imageUrl, createdBy: username, placeLikes: [], likesCount: 0 });
            toast.success('Created succesfuly');
            navigate('/explore');
        } catch (error) {
            toast.error(error.message);
        }

    };
    // const initialFormState = { name: '', country: '', city: '', category: '', image: '', description: '', };
    const initialFormState = { name: '', country: '', city: '', category: '', description: '', };

    const [state, formAction, isPending] = useActionState(action, initialFormState);

    const backgroundImage =
        "https://plus.unsplash.com/premium_photo-1661883991651-b5487771e9aa?q=80&w=1516&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    return (
        <div
            className="min-h-screen bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className="flex min-h-screen items-center justify-center px-4 py-10">

                <div className="flex flex-col items-center space-y-6">

                    {/* Share Location Form */}
                    <div
                        className="w-full max-w-lg rounded-[20px] bg-white p-8"
                        style={{
                            boxShadow: "#00000057 1px 3px 4px",
                        }}
                    >
                        {/* Heading */}
                        <h1
                            className="mb-2 text-center text-3xl font-bold text-black"
                            style={{
                                textShadow: "#00000063 0px 3px 5px",
                            }}
                        >
                            Share a Place
                        </h1>

                        <p className="mb-6 text-center text-sm text-gray-500">
                            Discover something amazing? Share it with the world!
                        </p>

                        <form action={formAction}>
                            <div className="space-y-4">

                                {/* Place Name */}
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Place Name"
                                    required
                                    className="w-full rounded-md bg-[#E9EFF6] p-3 placeholder:text-[#000000]"
                                    style={{
                                        boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                                    }}
                                />

                                {/* Country and City */}
                                <div className="flex flex-col gap-4 sm:flex-row">
                                    <input
                                        type="text"
                                        name="country"
                                        placeholder="Country"
                                        required
                                        className="w-full rounded-md bg-[#E9EFF6] p-3 placeholder:text-[#000000]"
                                        style={{
                                            boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                                        }}
                                    />

                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City"
                                        required
                                        className="w-full rounded-md bg-[#E9EFF6] p-3 placeholder:text-[#000000]"
                                        style={{
                                            boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                                        }}
                                    />
                                </div>

                                {/* Category */}
                                <select
                                    required
                                    defaultValue=""
                                    name="category"
                                    className="w-full rounded-md bg-[#E9EFF6] p-3 text-gray-700"
                                    style={{
                                        boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                                    }}
                                >
                                    <option value="" disabled>
                                        Select Category
                                    </option>
                                    <option value="nature">Nature</option>
                                    <option value="beach">Beach</option>
                                    <option value="mountain">Mountain</option>
                                    <option value="city">City</option>
                                    <option value="historical">Historical Place</option>
                                    <option value="other">Other</option>
                                </select>

                                {/* Image URL */}

                                <ImageUpload onImageUpload={setImageUrl} />

                                {/* <input
                                    type="url"
                                    name="image"
                                    placeholder="Image URL (https://...)"
                                    className="w-full rounded-md bg-[#E9EFF6] p-3 placeholder:text-[#000000]"
                                    style={{
                                        boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                                    }}
                                /> */}

                                {/* Description */}
                                <textarea
                                    placeholder="Tell us about this amazing place..."
                                    rows="4"
                                    name="description"
                                    required
                                    className="w-full resize-none rounded-md bg-[#E9EFF6] p-3 placeholder:text-[#000000]"
                                    style={{
                                        boxShadow: "rgb(0 0 0 / 21%) 0px 7px 5px 0px",
                                    }}
                                />

                            </div>

                            {/* Share Button */}
                            <div className="mt-6 flex justify-center">
                                <button
                                    disabled={isPending}
                                    type="submit"
                                    className={isPending
                                        ? "h-10 w-full rounded-md bg-gradient-to-br from-[#9b9a9c] to-[#c0bfc1] text-white shadow-md shadow-blue-950"
                                        : "h-11 w-full cursor-pointer rounded-md bg-gradient-to-br from-[#7336FF] to-[#3269FF] font-semibold text-white shadow-md shadow-blue-950 hover:opacity-90"
                                    }
                                >
                                    Share Location
                                </button>
                            </div>
                        </form>

                        <div className="mt-5 text-center">
                            <Link
                                to="/"
                                className="text-sm text-[#7337FF] hover:underline"
                            >
                                Back to Home
                            </Link>
                        </div>

                    </div>

                    <Footer />
                </div>
            </div>
        </div>
    );
}