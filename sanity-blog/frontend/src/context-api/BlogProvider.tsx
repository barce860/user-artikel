import type { ReactNode } from "react";
import BlogContextProvider from "./BlogContext";
import { getAllComments, getAllPosts } from "@/db/posts";

export default async function BlogProvider({
  children,
}: {
  children: ReactNode;
}) {
  const posts = await getAllPosts();
  const comments = await getAllComments();

  return (
    <BlogContextProvider initialPosts={posts} initialComments={comments}>
      {children}
    </BlogContextProvider>
  );
}
