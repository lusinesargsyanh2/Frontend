import { useState } from "react";
import { useForm } from "react-hook-form";
import { Http } from "../helpers/api";
import type { Comment } from "../helpers/types";

type AddCommentProps = {
  postId: string;
  onAddComment: (comment: Comment) => void;
};

type CommentFormValues = {
  username: string;
  comment: string;
};

export default function AddComment({ postId, onAddComment }: AddCommentProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentFormValues>();

  const onSubmit = async ({ username, comment }: CommentFormValues) => {
    setSubmitError(null);

    try {
      const response = await Http.post<Comment>("/comments", {
        postId,
        username: username.trim(),
        comment: comment.trim(),
      });
      onAddComment(response.data);
      reset();
    } catch {
      setSubmitError("Could not add your comment. Please try again.");
    }
  };

  return (
    <form
      className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h3 className="font-semibold text-slate-900">Leave a comment</h3>

      <div>
        <label
          className="mb-1.5 block text-sm font-semibold text-slate-900"
          htmlFor="comment-username"
        >
          Username
        </label>
        <input
          autoComplete="name"
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
          id="comment-username"
          placeholder="Your name"
          {...register("username", {
            required: "Please enter a username.",
            validate: (value) =>
              value.trim().length > 0 || "Username cannot be blank.",
          })}
        />
        {errors.username && (
          <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errors.username.message}
          </p>
        )}
      </div>

      <div>
        <label
          className="mb-1.5 block text-sm font-semibold text-slate-900"
          htmlFor="comment-message"
        >
          Comment
        </label>
        <textarea
          className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
          id="comment-message"
          placeholder="Share a thoughtful response..."
          {...register("comment", {
            required: "Please write a comment.",
            validate: (value) =>
              value.trim().length > 0 || "Comment cannot be blank.",
          })}
        />
        {errors.comment && (
          <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errors.comment.message}
          </p>
        )}
      </div>

      {submitError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {submitError}
        </p>
      )}

      <div className="flex justify-end">
        <button
          className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Posting..." : "Post comment"}
        </button>
      </div>
    </form>
  );
}



