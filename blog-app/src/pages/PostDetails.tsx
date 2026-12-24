import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AddComment from "../components/AddComment";
import { Http } from "../helpers/api";
import type { Comment, Post } from "../helpers/types";

export default function PostDetails() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<{
    id: string;
    message: string;
  } | null>(null);
  const loading = Boolean(id) && loadedId !== id;
  const currentError = loadError?.id === id ? loadError?.message : null;

  useEffect(() => {
    if (!id) return;

    let active = true;
    Promise.all([
      Http.get<Post>(`/posts/${id}`),
      Http.get<Comment[]>(`/comments?postId=${id}`),
    ])
      .then(([postResponse, commentsResponse]) => {
        if (!active) return;
        setPost(postResponse.data);
        setComments(commentsResponse.data);
      })
      .catch(() => {
        if (active) {
          setLoadError({
            id,
            message: "Could not load this post. Please try again.",
          });
        }
      })
      .finally(() => {
        if (active) setLoadedId(id);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-12 text-slate-500 sm:px-8">
        Loading post...
      </main>
    );
  }

  if (currentError || !post || post.id !== id) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8" role="alert">
        <p className="text-slate-600">{currentError ?? "Post not found."}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8">
      <article className="border-b border-slate-200 pb-10">
        <p className="mb-3 text-sm font-medium text-indigo-600">
          From the community
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-6 whitespace-pre-wrap text-lg leading-8 text-slate-700">
          {post.content}
        </p>
      </article>

      <section aria-labelledby="comments-heading" className="py-8">
        <div className="mb-6 flex items-baseline justify-between gap-3">
          <h2
            id="comments-heading"
            className="text-xl font-semibold tracking-tight text-slate-900"
          >
            Comments
          </h2>
          <span className="text-sm text-slate-500">
            {comments.length} {comments.length === 1 ? "comment" : "comments"}
          </span>
        </div>

        {comments.length === 0 ? (
          <p className="rounded-xl bg-slate-100 px-4 py-5 text-sm text-slate-600">
            No comments yet.
          </p>
        ) : (
          <ul className="divide-y divide-slate-200">
            {comments.map((item) => (
              <li className="flex gap-4 py-5 first:pt-0" key={item.id}>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700"
                >
                  {item.username.trim().charAt(0).toUpperCase() || "?"}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.username}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap leading-6 text-slate-600">
                    {item.comment}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <AddComment
          postId={post.id}
          onAddComment={(newComment) =>
            setComments((currentComments) => [...currentComments, newComment])
          }
        />
      </section>
    </main>
  );
}

