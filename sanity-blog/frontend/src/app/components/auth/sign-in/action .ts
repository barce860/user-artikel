"use server";

import db from "@/db/index"; // Sesuaikan dengan path folder db Anda
import { users } from "@/db/schema"; // Sesuaikan dengan path schema Anda
import { eq } from "drizzle-orm";

export async function loginAction(loginData: { email: string; password: string }) {
  try {
    const { email, password } = loginData;

    // 1. Cari user di database menggunakan Drizzle
    const foundUsers = await db.select().from(users).where(eq(users.email, email)).limit(1);
    const user = foundUsers[0];

    // Jika user tidak ditemukan
    if (!user) {
      return { success: false, message: "Email atau password salah." };
    }

    // 2. Verifikasi Password (di sini menggunakan plain text seperti contoh sebelumnya)
    const isPasswordValid = user.password === password; 

    if (!isPasswordValid) {
      return { success: false, message: "Email atau password salah." };
    }

    // 3. Jika berhasil, kembalikan data user (tanpa password)
    return {
      success: true,
      message: "Login berhasil",
      user: {
        email: user.email,
        name: user.name ?? "User",
      },
    };

  } catch (error) {
    console.error("Server Action Error:", error);
    return { success: false, message: "Terjadi kesalahan pada server." };
  }
}