import { useContext, useState } from "react";
import { TiDeleteOutline } from "react-icons/ti";
import { FaImage } from "react-icons/fa6";
import { ContextUser } from "../../contextUser/contextUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { creatpost } from "./api/creatpost";
import { toast } from "react-toastify";

export default function CreatePost() {
  const { user } = useContext(ContextUser);
  const queryClient = useQueryClient();

  const [body, setBody] = useState("");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const query=useQueryClient()
  const { mutate, isPending } = useMutation({
    mutationFn: creatpost,
    onSuccess: () => {
      toast.success("Post created successfully");
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      handleCancel();
      query.invalidateQueries({queryKey:["feed"]})

    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to create post");
    },
  });

  function handleBodyChange(e) {
    setBody(e.target.value);
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }

    setImage(file);
    setImageUrl(URL.createObjectURL(file));
    e.target.value = "";
  }

  function removeImage() {
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }
    setImage(null);
    setImageUrl(null);
  }

  function handleCancel() {
    setBody("");
    removeImage();
  }

  function handleClick() {
    if (!body.trim() && !image) {
      toast.warning("Please write something or upload an image");
      return;
    }

    const formData = new FormData();
    if (body.trim()) {
      formData.append("body", body);
    }
    if (image) {
      formData.append("image", image);
    }

    mutate(formData);
  }

  return (
    <div className="w-full mx-auto bg-white rounded-2xl border border-gray-200/80 shadow-xs p-5">
      <div className="flex items-center gap-3 mb-3.5">
        <img
          src={
            user?.photo ||
            "https://flowbite.com/docs/images/people/profile-picture-5.jpg"
          }
          alt="User Avatar"
          className="w-11 h-11 rounded-full object-cover shrink-0 border border-gray-200"
        />
        <div>
          <h3 className="text-[15px] font-semibold text-gray-900 leading-snug">
            {user?.name || "lama Awny shaaban"}
          </h3>
        </div>
      </div>

      <textarea
        rows={4}
        placeholder="What's on your mind"
        value={body}
        onChange={handleBodyChange}
        className="w-full rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none p-3.5 text-[15px] text-gray-800 placeholder-gray-400 resize-y min-h-[110px] transition"
      />

      {imageUrl && (
        <div className="relative mt-3 rounded-xl overflow-hidden border border-gray-200">
          <img
            src={imageUrl}
            alt="Selected preview"
            className="w-full max-h-64 object-cover"
          />
          <button
            type="button"
            onClick={removeImage}
            aria-label="Remove image"
            className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center rounded-full bg-gray-900/75 hover:bg-gray-900 text-white shadow-sm transition cursor-pointer"
          >
            <TiDeleteOutline className="w-6 h-6 shrink-0" />
          </button>
        </div>
      )}

      <hr className="my-4 border-gray-200" />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-5">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm font-medium text-gray-700 cursor-pointer transition">
            <FaImage className="w-4 h-4 text-emerald-600" />
            <span>Upload Photo</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isPending}
            className="inline-flex items-center bg-neutral-100 hover:bg-neutral-200 disabled:opacity-50 text-gray-700 justify-center gap-2 font-semibold text-sm px-3.5 py-2.5 rounded-xl transition cursor-pointer"
          >
            <span>cancel</span>
          </button>

          <button
            type="button"
            onClick={handleClick}
            disabled={isPending}
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-xs transition cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{isPending ? "Posting..." : "Post"}</span>
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}