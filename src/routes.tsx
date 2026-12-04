import { lazy } from "react";
import { Navigate, type RouteObject } from "react-router";
import App from "./App";

// The route table, kept apart from main.tsx so tests can build a memory
// router from it. Pages are lazy: each one is its own chunk and loads inside
// the shell's Suspense boundary (src/App.tsx).
const Home = lazy(() => import("./pages/Home"));
const Work = lazy(() => import("./pages/Work"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Experience = lazy(() => import("./pages/Experience"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));
const Reading = lazy(() => import("./pages/Reading"));
const NotFound = lazy(() => import("./pages/NotFound"));

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "work", element: <Work /> },
      { path: "work/:slug", element: <CaseStudy /> },
      { path: "experience", element: <Experience /> },
      // One page, two addresses: /writing is the new name, /blog keeps
      // working because every article lives under /blog/<id>.
      { path: "writing", element: <Blog /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:postId", element: <BlogPostPage /> },
      { path: "reading", element: <Reading /> },
      // Old addresses. Navigate replaces the history entry, so Back does
      // not bounce through the old address.
      { path: "projects", element: <Navigate to="/work" replace /> },
      { path: "misc", element: <Navigate to="/#recognition" replace /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
