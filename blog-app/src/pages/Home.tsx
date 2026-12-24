import { useEffect, useState } from "react";
import CustomLink from "../components/CustomLink";
import { Http } from "../helpers/api";
import type { Post } from "../helpers/types";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Http.get<Post[]>("/posts")
      .then(({ data }) => {
        setPosts(data);
      })
      .catch(() => {
        setError("We couldn’t load the posts. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
      <section className="relative overflow-hidden border-b border-slate-200 py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-24 size-72 rounded-full bg-indigo-100/70 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Ideas, stories & perspectives
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
            Words worth
            <span className="block text-indigo-600">spending time with.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            A quiet corner for fresh ideas, personal stories, and thoughtful
            conversation.
          </p>
          <CustomLink
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            to="/add-post"
          >
            Write a post <span aria-hidden="true">↗</span>
          </CustomLink>
        </div>
      </section>

      <section aria-labelledby="latest-heading" className="pt-10 sm:pt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-slate-500">
              Take a moment to read
            </p>
            <h2
              id="latest-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
            >
              Latest posts
            </h2>
          </div>
          {!loading && !error && posts.length > 0 && (
            <span className="pb-1 text-sm text-slate-500">
              {posts.length} {posts.length === 1 ? "story" : "stories"}
            </span>
          )}
        </div>

        {loading ? (
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-500">
            Loading posts...
          </p>
        ) : error ? (
          <p
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700"
            role="alert"
          >
            {error}
          </p>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <h3 className="font-semibold text-slate-900">
              Your reading list starts here
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              There aren’t any posts yet. Be the first to share an idea.
            </p>
            <CustomLink
              className="mt-5 inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              to="/add-post"
            >
              Create the first post{" "}
              <span aria-hidden="true" className="ml-1">
                →
              </span>
            </CustomLink>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {posts.map((post, index) => (
              <li key={post.id}>
                <CustomLink
                  className="group flex h-full min-h-52 flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-slate-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:p-7"
                  to={`/posts/${post.id}`}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-lg text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                    >
                      ↗
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 transition group-hover:text-indigo-700">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {post.content}
                  </p>
                </CustomLink>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
