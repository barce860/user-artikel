import { desc, eq } from "drizzle-orm";
import db from "./index";
import { articles, users, categorys, comments } from "./schema";

const blogImages = [
  "/images/blog/blog-cover-1.jpg",
  "/images/blog/blog-cover-2.jpg",
  "/images/blog/blog-cover-3.jpg",
  "/images/blog/blog-cover-4.jpg",
  "/images/blog/blog-cover-5.jpg",
  "/images/blog/blog-cover-6.jpg",
  "/images/blog/blog-cover-7.jpg",
  "/images/blog/blog-cover-8.jpg",
  "/images/blog/blog-cover-9.jpg",
  "/images/blog/blog-cover-10.jpg",
];

const authorImages = [
  "/images/avatar/user-1.jpg",
  "/images/avatar/user-3.jpg",
  "/images/avatar/user-4.jpg",
  "/images/avatar/user-5.jpg",
  "/images/avatar/user-6.jpg",
  "/images/avatar/user-7.jpg",
  "/images/avatar/user-8.jpg",
  "/images/avatar/user-10.jpg",
];

const commentImages = [
  "/images/avatar/user-5.jpg",
  "/images/avatar/user-6.jpg",
  "/images/avatar/user-7.jpg",
  "/images/avatar/user-8.jpg",
];

const slugify = (title: string, id: number) => {
  return `${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}-${id}`;
};

export type BlogPost = {
  id: number;
  _id: string;
  title: string;
  slug: { current: string };
  badge?: string;
  publishedAt: string;
  mainImage: { asset: { url: string } };
  author: {
    name: string;
    slug: { current: string };
    position: string;
    bio: Array<{
      children: Array<{
        text: string;
      }>;
    }>;
    image: { asset: { url: string } };
  };
  categories: Array<{ title: string; slug: { current: string } }>;
  body: string;
};

export type BlogComment = {
  id: number;
  articleId: number | null;
  name: string;
  image: { asset: { url: string } };
  comment: string;
  reply?: boolean;
};

export async function getAllPosts() {
  const rows = await db
    .select({
      id: articles.id,
      title: articles.title,
      content: articles.content,
      userId: articles.userId,
      categoryId: articles.categoryId,
      createdAt: articles.createdAt,
      authorName: users.name,
      authorRole: users.role,
      authorLocation: users.alamat,
      categoryName: categorys.name,
    })
    .from(articles)
    .leftJoin(users, eq(articles.userId, users.id))
    .leftJoin(categorys, eq(articles.categoryId, categorys.id))
    .orderBy(desc(articles.createdAt));

  return rows.map((row) => ({
    id: row.id,
    _id: String(row.id),
    title: row.title,
    slug: { current: slugify(row.title, row.id) },
    badge: undefined,
    publishedAt: row.createdAt?.toString() ?? new Date().toISOString(),
    mainImage: {
      asset: { url: blogImages[(row.id - 1) % blogImages.length] },
    },
    author: {
      name: row.authorName ?? "Unknown Author",
      slug: { current: slugify(row.authorName ?? "Unknown Author", row.userId ?? 0) },
      position: row.authorRole ?? "Author",
      bio: [
        {
          children: [
            {
              text:
                row.authorLocation && row.authorLocation !== ""
                  ? `Author based in ${row.authorLocation}`
                  : "No author biography available.",
            },
          ],
        },
      ],
      image: {
        asset: {
          url: authorImages[((row.userId ?? 1) - 1) % authorImages.length],
        },
      },
    },
    categories: [
      {
        title: row.categoryName ?? "General",
        slug: { current: slugify(row.categoryName ?? "General", row.categoryId ?? 0) },
      },
    ],
    body: row.content,
  }));
}

export async function getAllComments() {
  const rows = await db
    .select({
      id: comments.id,
      articleId: comments.articleId,
      comment: comments.comment,
      userId: comments.userId,
      userName: users.name,
    })
    .from(comments)
    .leftJoin(users, eq(comments.userId, users.id));

  return rows.map((row, index) => ({
    id: row.id,
    articleId: row.articleId,
    name: row.userName ?? "Guest",
    image: {
      asset: {
        url: commentImages[index % commentImages.length],
      },
    },
    comment: row.comment,
  }));
}
