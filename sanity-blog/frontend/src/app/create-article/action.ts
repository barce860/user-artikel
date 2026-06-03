"use server";

import db from "@/db"; // Sesuaikan dengan path instance Drizzle db Anda
import { articles } from "@/db/schema"; // Sesuaikan dengan path file skema Anda
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type CreateArticleInput = {
  title: string;
  content: string;
  userId: number;
  categoryId: number; 
};

export async function createArticle(data: CreateArticleInput) {
  try {
    // Validasi data dasar
    if (!data.title || !data.content) {
      return { success: false, message: "Judul dan konten tidak boleh kosong." };
    }

    if (!data.userId || !data.categoryId) {
      return { success: false, message: "User ID dan Category ID diperlukan." };
    }

    // Insert ke database menggunakan Drizzle
    await db.insert(articles).values({
      title: data.title,
      content: data.content,
      userId: data.userId,
      categoryId: data.categoryId,
    });

    // Revalidasi cache halaman agar artikel baru langsung muncul (sesuaikan path-nya)
    revalidatePath("/articles");

    return { success: true, message: "Artikel berhasil disimpan!" };
  } catch (error) {
    console.error("Gagal menyimpan artikel:", error);
    return { success: false, message: "Terjadi kesalahan pada server saat menyimpan artikel." };
  }
}