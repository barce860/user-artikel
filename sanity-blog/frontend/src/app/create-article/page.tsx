"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
// Import Server Action yang sudah dibuat sebelumnya
import { createArticle } from "./action"; 

const CreateArticlePage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [localUser, setLocalUser] = useState<{ id?: number; user: string; name: string } | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [form, setForm] = useState({ title: "", summary: "", content: "" });
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        setLocalUser(JSON.parse(storedUser));
      }
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (isReady && status === "unauthenticated" && !localUser) {
      router.push("/sign-in");
    }
  }, [status, localUser, isReady, router]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setFeedback("Menyimpan artikel...");

    // Mengambil ID user dari session atau local storage.
    // Pastikan NextAuth Anda sudah di-konfigurasi untuk mengembalikan ID user.
    // Jika tidak ditemukan, menggunakan fallback ID 1 (hanya untuk testing).
    const currentUserId = (session?.user as any)?.id || localUser?.id || 1;
    
    // Karena form belum memiliki opsi pemilihan kategori, kita set default kategori = 1
    const defaultCategoryId = 1;

    try {
      const response = await createArticle({
        title: form.title,
        // Jika Anda ingin menyertakan ringkasan (summary) ke dalam konten:
        // content: `**Ringkasan:** ${form.summary}\n\n${form.content}`,
        content: form.content,
        userId: currentUserId,
        categoryId: defaultCategoryId,
      });

      if (response.success) {
        setFeedback(response.message);
        setForm({ title: "", summary: "", content: "" }); // Reset form
      } else {
        setFeedback(`Gagal menyimpan artikel: ${response.message}`);
      }
    } catch (error) {
      console.error(error);
      setFeedback("Terjadi kesalahan sistem saat menyimpan artikel.");
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading" || !isReady) {
    return (
      <section className="pt-28 pb-20">
        <div className="container">
          <p className="text-lg font-medium">Memeriksa status login...</p>
        </div>
      </section>
    );
  }

  if (!session && !localUser) {
    return null;
  }

  return (
    <section className="pt-28 pb-20 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 shadow-lg rounded-3xl p-8">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white mb-4">Buat Artikel Baru</h1>
          <p className="text-sm text-slate-500 dark:text-slate-300 mb-6">
            Hanya pengguna yang sudah login dapat membuat artikel. Lengkapi judul, ringkasan, dan isi artikel Anda.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Judul Artikel</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
                placeholder="Masukkan judul artikel"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Ringkasan</label>
              <textarea
                value={form.summary}
                onChange={(e) => handleChange("summary", e.target.value)}
                placeholder="Tulis ringkasan singkat artikel Anda"
                rows={3}
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Isi Artikel</label>
              <textarea
                value={form.content}
                onChange={(e) => handleChange("content", e.target.value)}
                placeholder="Tulis isi artikel Anda di sini"
                rows={10}
                className="w-full rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-4 text-sm text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? "Menyimpan..." : "Simpan Artikel"}
            </button>
          </form>

          {feedback && (
            <div className={`mt-6 rounded-2xl border p-4 text-sm ${
              feedback.includes("Gagal") || feedback.includes("kesalahan")
                ? "border-red-200 bg-red-50 text-red-900 dark:border-red-700 dark:bg-red-950 dark:text-red-200"
                : "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-200"
            }`}>
              {feedback}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CreateArticlePage;