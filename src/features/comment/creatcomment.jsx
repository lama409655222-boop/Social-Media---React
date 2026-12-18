import { useContext, useState } from "react";
import { FaRegImage } from "react-icons/fa6";
import { LuSend } from "react-icons/lu";
import { TiDeleteOutline } from "react-icons/ti";
import { ContextUser } from "../../contextUser/contextUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { creatcomment } from "./api/creatcomment";

export default function CreateComment({ postId, onCommentSuccess }) {
  const { user } = useContext(ContextUser);
  const queryClient = useQueryClient();

  const [bodycomment, setBodycomment] = useState("");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);

  const { mutate, isPending } = useMutation({
    mutationFn: creatcomment,
    onSuccess: () => {
      toast.success("Comment added successfully");
      queryClient.invalidateQueries({ queryKey: ["comment"] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      onCommentSuccess?.();
      setBodycomment("");
      removeImage();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to add comment");
    },
  });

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

  function handleSubmit(e) {
    e.preventDefault();
    if (!postId || isPending) return;

    const trimmed = bodycomment.trim();
    if (!trimmed && !image) return;

    const formData = new FormData();
    if (trimmed) {
      formData.append("content", trimmed);
    }
    if (image) {
      formData.append("image", image);
    }

    mutate({ formData, id: postId });
  }

  const hasContent = Boolean(bodycomment.trim() || image);

  return (
    <form onSubmit={handleSubmit} className="pt-3 px-4 pb-4">
      <div className="flex items-start gap-3">
        <img
          src={
            user?.photo ||
            "https://flowbite.com/docs/images/people/profile-picture-5.jpg"
          }
          alt="User Avatar"
          className="w-9 h-9 rounded-full object-cover shrink-0 border border-gray-200 mt-0.5"
        />

        <div className="relative flex-1 bg-[#F0F2F5] focus-within:bg-[#F5F7FA] border border-gray-200/80 focus-within:border-blue-400 rounded-2xl px-4 pt-3 pb-2.5 transition">
          <textarea
            value={bodycomment}
            onChange={(e) => setBodycomment(e.target.value)}
            disabled={isPending}
            rows={1}
            placeholder="Write a comment..."
            className="w-full bg-transparent resize-none text-sm text-gray-800 placeholder-gray-400 focus:outline-none leading-relaxed max-h-28"
          />

          {/* معاينة الصورة المرفقة */}
          {imageUrl && (
            <div className="relative inline-block mt-1.5 mb-2">
              <img
                src={imageUrl}
                alt="Comment preview"
                className="h-20 w-28 object-cover rounded-xl border border-gray-200"
              />
              <button
                type="button"
                onClick={removeImage}
                aria-label="Remove image"
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900/80 hover:bg-gray-900 text-white flex items-center justify-center cursor-pointer transition"
              >
                <TiDeleteOutline className="w-4 h-4 shrink-0" />
              </button>
            </div>
          )}

          {/* شريط الأدوات السفلي */}
          <div className="flex items-center justify-between pt-1">
            <div className="relative flex items-center gap-2">
              <label
                title="Add photo"
                className="p-1.5 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-200/70 transition cursor-pointer"
              >
                <FaRegImage className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  disabled={isPending}
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={!hasContent || isPending}
              aria-label="Send comment"
              className={`w-9 h-9 rounded-full flex items-center justify-center text-white transition ${
                hasContent && !isPending
                  ? "bg-blue-500 hover:bg-blue-600 cursor-pointer"
                  : "bg-blue-300 cursor-not-allowed"
              }`}
            >
              <LuSend className="w-4 h-4 -ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}