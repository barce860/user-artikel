'use client'

import React, { createContext, useContext, useState } from 'react'
import type { BlogComment, BlogPost } from '@/db/posts'

type BlogContextProps = {
  posts: BlogPost[]
  comments: BlogComment[]
  loading: boolean
  error: string | null
}

const BlogContext = createContext<BlogContextProps | undefined>(undefined)

const BlogProvider = ({
  children,
  initialPosts,
  initialComments,
}: {
  children: React.ReactNode
  initialPosts: BlogPost[]
  initialComments: BlogComment[]
}) => {
  const [posts] = useState<BlogPost[]>(initialPosts ?? [])
  const [comments] = useState<BlogComment[]>(initialComments ?? [])
  const [loading] = useState(false)
  const [error] = useState<string | null>(null)

  return (
    <BlogContext.Provider value={{ posts, comments, loading, error }}>
      {children}
    </BlogContext.Provider>
  )
}

export default BlogProvider

export const useBlogContext = () => {
  const context = useContext(BlogContext)
  if (context === undefined) {
    throw new Error('useBlogContext must be used within a BlogProvider')
  }
  return context
}
