import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import AddPost from "../pages/AddPost";
import PostDetails from "../pages/PostDetails";
import Layout from "../components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "add-post",
        element: <AddPost />,
      },
      {
        path: "posts/:id",
        element: <PostDetails />,
      },
    ],
  },
]);
