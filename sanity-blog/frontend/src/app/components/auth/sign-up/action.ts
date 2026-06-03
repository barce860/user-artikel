"use server";

import db from "@/db"; // 💡 Sesuaikan dengan lokasi export db Drizzle kamu
import { users } from "@/db/schema"; // 💡 Sesuaikan dengan lokasi schema Drizzle kamu
import { eq } from "drizzle-orm";

export async function registerAction(formData: any) {
  try {
    // 1. Destrukturisasi seluruh data yang dikirim dari form frontend
    const { name, email, password, jkl, alamat } = formData;

    // 2. Validasi Server-Side untuk memastikan tidak ada bypass data kosong
    if (!name || !email || !password || !jkl || !alamat) {
      return { success: false, message: "Semua data wajib diisi!" };
    }

    // 3. Cek apakah email sudah terdaftar di database
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      return { success: false, message: "Email ini sudah terdaftar!" };
    }

    // 4. Masukkan data ke MySQL menggunakan Drizzle
    // Catatan: Jika di file schema kamu kolom waktu menggunakan snake_case, 
    // sesuaikan key di bawah (misal, updateAt menjadi update_at)
    await db.insert(users).values({
      name: name,
      email: email,
      password: password, // ✨ Rekomendasi produksi: enkripsi dengan bcryptjs
      jkl: jkl,
      alamat: alamat,
      role: "user",
      createdAt: new Date(), 
    });

    return { success: true, message: "Pendaftaran berhasil! Mengalihkan..." };

  } catch (error: any) {
    // Log error asli dicetak di terminal VS Code untuk proses debug kamu
    console.error("Register Action Error:", error);
    
    return { 
      success: false, 
      message: "Terjadi kesalahan pada server. Silakan coba lagi." 
    };
  }
}