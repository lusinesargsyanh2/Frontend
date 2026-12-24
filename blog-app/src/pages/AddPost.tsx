import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Http } from "../helpers/api";

type PostFormValues = {
  title: string;
  content: string;
};

export default function AddPost() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostFormValues>();

  const onSubmit = async ({ title, content }: PostFormValues) => {
    setSubmitError(null);

    try {
      const post = await Http.post("/posts", {
        title: title.trim(),
        content: content.trim(),
      });

      navigate(`/posts/${post.data.id}`);
    } catch {
      setSubmitError("Could not save your post. Please try again.");
    }
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-9">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
          New post
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          Share an idea
        </h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
          Give your post a title and write what’s on your mind.
        </p>
      </div>

      <form
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-900"
            htmlFor="post-title"
          >
            Title
          </label>
          <input
            autoComplete="off"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            id="post-title"
            maxLength={120}
            placeholder="A clear, memorable title"
            {...register("title", {
              required: "Please enter a title.",
              validate: (value) => value.trim().length > 0 || "Title cannot be blank.",
            })}
          />
          {errors.title && (
            <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label
            className="mb-2 block text-sm font-semibold text-slate-900"
            htmlFor="post-content"
          >
            Content
          </label>
          <textarea
            className="min-h-56 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            id="post-content"
            placeholder="Start writing your post..."
            {...register("content", {
              required: "Please enter some content.",
              validate: (value) => value.trim().length > 0 || "Content cannot be blank.",
            })}
          />
          {errors.content && (
            <p className="mt-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errors.content.message}
            </p>
          )}
        </div>

        {submitError && (
          <p
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {submitError}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            className="rounded-full px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-60"
            disabled={isSubmitting}
            onClick={() => navigate(-1)}
            type="button"
          >
            Cancel
          </button>
          <button
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-wait disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Publishing..." : "Publish post"}
          </button>
        </div>
      </form>
    </main>
  );
}

