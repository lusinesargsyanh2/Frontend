import { Outlet } from "react-router-dom";
import CustomLink from "./CustomLink";

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
    isActive
      ? "bg-white text-slate-950 shadow-sm"
      : "text-slate-300 hover:bg-white/10 hover:text-white"
  }`;

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-white/10 bg-slate-950 text-white shadow-lg shadow-slate-900/5">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <CustomLink
            to="/"
            className="flex w-fit items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
          >
            {/* <span className="grid size-10 place-items-center rounded-xl bg-indigo-500 text-lg font-bold text-white shadow-md shadow-indigo-950/40">
              i
            </span> */}
            <span>
              <span className="block text-lg font-semibold tracking-tight">
                Your space to share ideas
              </span>
            </span>
          </CustomLink>

          <nav aria-label="Main navigation" className="flex items-center gap-2">
            <CustomLink end to="/" className={linkClassName}>
              Home
            </CustomLink>
            <CustomLink to="/add-post" className={linkClassName}>
              <span aria-hidden="true" className="mr-1">
                ＋
              </span>
              Write a post
            </CustomLink>
          </nav>
        </div>
      </header>

      <Outlet />
    </div>
  );
}
