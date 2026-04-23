import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PostList from "./pages/posts/PostList";
import { getPosts } from "./services/postService";

const routers = createBrowserRouter([
  {
    path: "/posts",
    element: <PostList />,
    loader: async () => {
      return getPosts();
    },
    children: [
      { index: true, element: <PostList /> },
      { path: "create", element: <PostCreate /> },
      { path: ":id", element: <PostDetail /> },
      { path: "edit/:id", element: <PostEdit /> },
    ],
  },
]);

export default function Routes() {
  return <RouterProvider router={routers} />;
}
