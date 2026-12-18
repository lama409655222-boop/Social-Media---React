import { useState } from "react";
import CreateComment from "../features/comment/creatcomment";
import { formatFacebookTime } from "../utiltiy/data";
import CommentItem from "../features/comment/commentItem";
import { getcomment } from "../features/comment/api/getcomment";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { deletpost } from "../features/post/api/deletpost";
import { upDatapost } from "../features/post/api/updata";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("UserData");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Post({ post }) {
  const [showComments, setShowComments] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [body, setBody] = useState(post?.body ?? "");

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["comment"],
    queryFn: () => getcomment(post._id),
    enabled: Boolean(post?._id),
  });
  const { mutate: deletePostMutate, isPending: isDeleting } = useMutation({
    mutationFn: deletpost,
    onSuccess: () => {
      setIsOpen(false);
      queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
  });

  const { mutate: updatePostMutate, isPending: isUpdating } = useMutation({
    mutationFn: upDatapost,
    onSuccess: () => {
      setIsOpen(false);
      setIsEditing(false);
      queryClient.invalidateQueries({ queryKey: ["feed"] });
    },
  });

  if (!post) return null;

  const currentUser = getStoredUser();
  const currentUserId = currentUser?._id;
  const postUserId = post?.user?._id;
  const isOwner = Boolean(
    currentUserId && postUserId && currentUserId === postUserId
  );

  const comments = data?.data?.comments ?? [];
  const topComment = post?.topComment ?? comments[0] ?? null;

  function handleOpenEdit() {
    setBody(post?.body ?? "");
    setIsEditing(true);
    setIsOpen(false);
  }

  function onCancel() {
    setBody(post?.body ?? "");
    setIsEditing(false);
  }

  function handleDelete() {
    if (!post?._id || isDeleting || !isOwner) return;
    deletePostMutate(post._id);
    setIsOpen(false);
  }

  function handleSave() {
    const trimmed = body.trim();
    if (!post?._id || isUpdating || !isOwner || !trimmed) return;
    updatePostMutate({ id: post._id, body: trimmed });
  }

  function visibleComments() {
    const list = [...comments];

    list.sort((a, b) => {
      const timeDiff =
        new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0);
      if (timeDiff !== 0) return timeDiff;

      const aLikes = a?.likesCount ?? a?.likes?.length ?? 0;
      const bLikes = b?.likesCount ?? b?.likes?.length ?? 0;
      return bLikes - aLikes;
    });

    return showAllComments ? list : list.slice(0, 3);
  }

  const handleCommentSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["comment"] });
  };

  const displayedComments = visibleComments();

  return (
    <article className="bg-white border border-gray-200 w-full rounded-xl shadow-sm overflow-hidden text-left my-4">
      <div className="p-4 flex items-center justify-between">
        <Link to={`/profile/${post?.user?._id}`} className="flex-shrink-0">
          <div className="flex items-center space-x-3 min-w-0">
            <img
              className="w-11 h-11 rounded-full object-cover flex-shrink-0 border border-gray-100"
              src={post?.user?.photo || "/default-avatar.png"}
              alt={post?.user?.name || "User Avatar"}
            />

            <div className="min-w-0">
              <h6 className="font-semibold text-gray-900 text-sm sm:text-base truncate hover:underline cursor-pointer">
                {post?.user?.name || "Unknown User"}
              </h6>

              <div className="flex items-center space-x-1.5 text-xs text-gray-500 truncate">
                <span>{formatFacebookTime(post.createdAt)}</span>
                <span>·</span>
                <span className="whitespace-nowrap">
                  {post?.privacy || "Public"}
                </span>
              </div>
            </div>
          </div>
        </Link>

        {isOwner && (
          <div className="relative inline-block">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-xs transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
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
                      onClick={handleDelete}
                      className="flex w-full items-center rounded-lg px-3 py-2 text-start text-rose-600 hover:bg-rose-50 disabled:opacity-50"
                    >
                      {isDeleting ? "deleting..." : "delete"}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleOpenEdit}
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

      {/* نص المنشور أو بوكس التعديل */}
      {post?.body &&
        (isEditing ? (
          <div className="mt-1 px-4 pb-3">
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={4}
              dir="auto"
              className="w-full min-h-[132px] rounded-2xl border border-slate-300 bg-white px-4 py-3 text-[15px] leading-6 text-slate-800 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 resize-y"
            />

            <div className="mt-3 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                disabled={isUpdating}
                className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={isUpdating || !body.trim()}
                className="rounded-full bg-[#1877f2] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166fe5] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUpdating ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        ) : (
          <Link to={`/postdetails/${post._id}`}>
            <p className="px-4 pb-3 text-gray-800 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {post.body}
            </p>
          </Link>
        ))}

      {/* صورة المنشور */}
      {post?.image && (
        <div className="w-full bg-gray-100 overflow-hidden">
          <img
            src={post.image}
            alt="Post media"
            className="w-full max-h-[500px] object-cover"
          />
        </div>
      )}

      {/* شريط الإحصائيات */}
      <div className="px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm text-gray-500 border-b border-gray-100">
        <div className="flex items-center space-x-1.5">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-600 text-white text-[11px]">
            👍
          </span>
          <span>{post?.likesCount ?? 0} likes</span>
        </div>

        <div className="flex items-center space-x-3">
          <span>{post?.sharesCount ?? 0} shares</span>
          <button
            type="button"
            onClick={() => setShowComments((prev) => !prev)}
            className="hover:underline"
          >
            {data?.meta?.pagination?.total ?? post?.commentsCount ?? 0} comments
          </button>
          <Link
            to={`/postdetails/${post._id}`}
            className="text-blue-600 font-medium hover:underline"
          >
            View details
          </Link>
        </div>
      </div>

      {/* أزرار التفاعل */}
      <div className="px-2 py-1.5 grid grid-cols-3 gap-1 text-sm font-medium text-gray-600 border-b border-gray-100">
        <button
          type="button"
          aria-label="Like"
          className="flex items-center justify-center space-x-2 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"
            />
          </svg>
          <span>Like</span>
        </button>

        <button
          type="button"
          aria-label="Comment"
          aria-expanded={showComments}
          onClick={() => setShowComments((prev) => !prev)}
          className={`flex items-center justify-center space-x-2 py-2 rounded-lg hover:bg-gray-100 transition-colors ${
            showComments
              ? "text-blue-600 bg-blue-50/60"
              : "hover:text-blue-600"
          }`}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <span>Comment</span>
        </button>

        <button
          type="button"
          aria-label="Share"
          className="flex items-center justify-center space-x-2 py-2 rounded-lg hover:bg-gray-100 hover:text-blue-600 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          <span>Share</span>
        </button>
      </div>

      {/* معاينة TOP COMMENT قبل فتح قسم التعليقات */}
      {!showComments && topComment && (
        <div className="px-4 py-3">
          <div className="rounded-xl px-3.5 py-2.5">
            <CommentItem comment={topComment} postId={post._id}  />

            {(post?.commentsCount ?? 0) > 0 && (
              <button
                type="button"
                onClick={() => setShowComments(true)}
                className="mt-2 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:underline"
              >
                View all comments
              </button>
            )}
          </div>
        </div>
      )}

      {/* قسم التعليقات الكامل عند الفتح */}
      {showComments && (
        <div className="px-4 py-2">
          {isLoading ? (
            <p className="py-3 text-xs text-slate-400">Loading comments...</p>
          ) : (
            displayedComments.map((item) => (
              <CommentItem key={item._id} comment={item} />
            ))
          )}

          {comments.length > 3 && (
            <button
              type="button"
              onClick={() => setShowAllComments((prev) => !prev)}
              className="mt-1 text-xs font-medium text-slate-500 hover:text-slate-700 hover:underline"
            >
              {showAllComments
                ? "Show less"
                : `View all ${comments.length} comments`}
            </button>
          )}

          <CreateComment
            postId={post._id}
            onCommentSuccess={handleCommentSuccess}
          />
        </div>
      )}
    </article>
  );
}