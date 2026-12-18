import { useState } from "react";
import { formatFacebookTime } from "../../utiltiy/data";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletcomment } from "./api/deletcommemt";
import { upDatacomment } from "./api/updatacomment";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("UserData");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function CommentItem({ comment, postId }) {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [body, setBody] = useState(comment?.content ?? "");

  const resolvedPostId = postId ?? comment?.post ?? comment?.postId;

  const { mutate: deleteCommentMutate, isPending: isDeleting } = useMutation({
    mutationFn: deletcomment,
    onSuccess: () => {
      setIsOpen(false);
      queryClient.invalidateQueries({ queryKey: ["comment"] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
  });

  const { mutate: updateCommentMutate, isPending: isUpdating } = useMutation({
    mutationFn: upDatacomment,
    onSuccess: () => {
      setIsOpen(false);
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ["comment"] });
      queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
  });

  const currentUser = getStoredUser();
  const currentUserId = currentUser?._id;
  const postUserId = comment?.commentCreator?._id;
  const isOwner = Boolean(
    currentUserId && postUserId && currentUserId === postUserId
  );

  function onCancel() {
    setBody(comment?.content ?? "");
    setIsEditing(false);
  }

  function handleSave() {
    const trimmed = body.trim();
    if (!isOwner || !trimmed || !resolvedPostId || !comment?._id) return;

    updateCommentMutate({
      id: comment._id,
      idcomment: comment._id, // متوافق مع أي تسمية في updatacomment.js
      body: trimmed,
      idpost: resolvedPostId,
    });
  }

  return (
    <div className="flex items-start gap-2.5 py-2 px-5 text-left">
      <img
        src={comment?.commentCreator?.photo || "/default-avatar.png"}
        alt={comment?.commentCreator?.name || "User"}
        className="h-8 w-8 rounded-full object-cover flex-shrink-0 border border-gray-200 mt-0.5"
      />

      <div className="flex-1 min-w-0 flex justify-between ">
        <div className="inline-block max-w-full rounded-2xl bg-slate-100 px-3.5 py-2 text-slate-900">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-tight">
            <span className="text-xs font-bold text-slate-900">
              {comment?.commentCreator?.name}
            </span>
            {comment?.commentCreator?.username && (
              <span className="text-[11px] text-slate-400">
                @{comment.commentCreator.username.replace(/^@/, "")}
              </span>
            )}
            {comment?.createdAt && (
              <span className="text-[11px] text-slate-400">
                {formatFacebookTime(comment.createdAt)}
              </span>
            )}
          </div>

          {isEditing ? (
       <div className="mt-1.5 w-full min-w-[240px] sm:min-w-[340px]">
  <textarea
    value={body}
    onChange={(e) => setBody(e.target.value)}
    rows={3}
    dir="auto"
    placeholder="Edit your comment..."
    className="w-full min-h-[88px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-5 text-slate-800 shadow-xs outline-none transition focus:border-[#1877f2] focus:ring-3 focus:ring-[#1877f2]/15 resize-y"
  />

  <div className="mt-2 flex items-center justify-between gap-2">
    <span className="text-[11px] text-slate-400">
      {body.trim().length} chars
    </span>

    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onCancel}
        disabled={isUpdating}
        className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200/70 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Cancel
      </button>

      <button
        type="button"
        onClick={handleSave}
        disabled={isUpdating || !body.trim()}
        className="rounded-lg bg-[#1877f2] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#166fe5] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isUpdating ? "Saving..." : "Save"}
      </button>
    </div>
  </div>
</div>
          ) : (
            comment?.content && (
              <p className="mt-1 text-xs sm:text-sm text-slate-800 whitespace-pre-line break-words leading-snug">
                {comment.content}
              </p>
            )
          )}

          {comment?.photo && (
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-200/70 bg-white max-w-[260px]">
              <img
                src={comment.photo}
                alt="Comment attachment"
                className="w-full max-h-64 object-cover"
              />
            </div>
          )}
        </div>

        {isOwner && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-xs transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </button>

            {isOpen && (
              <div className="absolute end-0 z-20 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                <ul className="space-y-0.5 text-sm font-medium text-slate-700">
                  <li>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => {
                        if (!isOwner || !resolvedPostId || !comment?._id) return;
                        deleteCommentMutate({
                          idPost: resolvedPostId,
                          idComment: comment._id,
                        });
                      }}
                      className="flex w-full items-center rounded-lg px-3 py-2 text-start hover:bg-slate-50 hover:text-slate-900"
                    >
                      {isDeleting ? "deleting..." : "delete"}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isOwner) return;
                        setBody(comment?.content ?? "");
                        setIsEditing(true);
                        setIsOpen(false);
                      }}
                      className="flex w-full items-center rounded-lg px-3 py-2 text-start hover:bg-slate-50 hover:text-slate-900"
                    >
                      update
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}