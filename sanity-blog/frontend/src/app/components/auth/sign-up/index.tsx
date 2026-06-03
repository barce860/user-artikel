"use client";

import Logo from "@/app/components/layout/logo";
import Link from "next/link";
import Loader from "@/app/components/shared/loader";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { registerAction } from "./action";

const SignUp = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [serverMessage, setServerMessage] = useState({ type: "", text: "" }); 
    const [formData, setFormData] = useState({ name: "", email: "", password: "", jkl: "", alamat: "" });
    const [validationErrors, setValidationErrors] = useState({ name: "", email: "", password: "", jkl: "", alamat: "" });

    useEffect(() => {
        const storedUser = typeof window !== "undefined" ? localStorage.getItem("user") : null;
        if (storedUser) {
            router.push("/");
        }
    }, [router]);

    // Fungsi Validasi Client-Side
    const validateForm = () => {
        let errors = { name: "", email: "", password: "", jkl: "", alamat: "" };
        let isValid = true;

        if (!formData.name.trim()) { errors.name = "Name is required."; isValid = false; }
        if (!formData.email) { errors.email = "Email is required."; isValid = false; }
        if (!formData.password) { errors.password = "Password is required."; isValid = false; }
        if (!formData.jkl) { errors.jkl = "Gender is required."; isValid = false; }
        if (!formData.alamat.trim()) { errors.alamat = "Address is required."; isValid = false; }

        setValidationErrors(errors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerMessage({ type: "", text: "" });

        if (!validateForm()) return;

        setLoading(true);

        try {
            // Mengirim data lengkap ke Server Action
            const result = await registerAction({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                jkl: formData.jkl,
                alamat: formData.alamat,
            });

            if (!result.success) {
                setServerMessage({ type: "error", text: result.message });
                return;
            }

            const userObject = { user: formData.email, name: formData.name };
            localStorage.setItem("user", JSON.stringify(userObject));
            setServerMessage({ type: "success", text: "Pendaftaran berhasil! Anda telah otomatis login." });
            setTimeout(() => {
                router.push("/");
            }, 1500);

        } catch (error) {
            setServerMessage({ type: "error", text: "Terjadi kesalahan. Silakan coba lagi." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section>
            <div className="relative w-full pt-32 pb-20 flex items-center justify-center dark:bg-baseInk min-h-screen">
                <div className="container">
                    <div className="-mx-4 flex flex-wrap justify-center">
                        <div className="w-full max-w-lg px-4">
                            <div className="dark:bg-surfaceDark bg-white shadow-card relative mx-auto overflow-hidden rounded-xl px-6 py-12 text-center sm:px-12 md:px-16 border border-gray dark:border-white/5">
                                
                                {/* Logo */}
                                <div className="mb-6 flex justify-center">
                                    <Logo />
                                </div>

                                {/* Judul Form */}
                                <div className="mb-8">
                                    <h3 className="text-2xl font-bold text-navyGray dark:text-white mb-1">Create Account</h3>
                                    <p className="text-sm text-navyGray/60 dark:text-white/60">Sign up to get started</p>
                                </div>

                                {/* Alert Box Pesan dari Server */}
                                {serverMessage.text && (
                                    <div className={`mb-5 p-3 text-sm rounded-md text-left border ${
                                        serverMessage.type === "success" 
                                            ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 text-green-700 dark:text-green-400" 
                                            : "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 text-red-700 dark:text-red-400"
                                    }`}>
                                        {serverMessage.text}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    {/* Input Nama */}
                                    <div className="mb-4 text-left">
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className={`input-class ${validationErrors.name ? 'border-red-500! focus:border-red-500!' : ''}`}
                                        />
                                        {validationErrors.name && <p className="text-red-500 text-xs mt-1">{validationErrors.name}</p>}
                                    </div>

                                    {/* Input Email */}
                                    <div className="mb-4 text-left">
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className={`input-class ${validationErrors.email ? 'border-red-500! focus:border-red-500!' : ''}`}
                                        />
                                        {validationErrors.email && <p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>}
                                    </div>

                                    {/* Input Jenis Kelamin (jkl) */}
                                    <div className="mb-4 text-left">
                                        <select
                                            onChange={(e) => setFormData({ ...formData, jkl: e.target.value })}
                                            className={`input-class bg-transparent ${validationErrors.jkl ? 'border-red-500! focus:border-red-500!' : ''}`}
                                            defaultValue=""
                                        >
                                            <option value="" disabled hidden>Select Gender</option>
                                            <option value="Laki-laki" className="dark:bg-surfaceDark text-black dark:text-white">Laki-laki</option>
                                            <option value="Perempuan" className="dark:bg-surfaceDark text-black dark:text-white">Perempuan</option>
                                        </select>
                                        {validationErrors.jkl && <p className="text-red-500 text-xs mt-1">{validationErrors.jkl}</p>}
                                    </div>

                                    {/* Input Alamat */}
                                    <div className="mb-4 text-left">
                                        <input
                                            type="text"
                                            placeholder="Address"
                                            onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                                            className={`input-class ${validationErrors.alamat ? 'border-red-500! focus:border-red-500!' : ''}`}
                                        />
                                        {validationErrors.alamat && <p className="text-red-500 text-xs mt-1">{validationErrors.alamat}</p>}
                                    </div>

                                    {/* Input Password */}
                                    <div className="mb-6 text-left">
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className={`input-class ${validationErrors.password ? 'border-red-500! focus:border-red-500!' : ''}`}
                                        />
                                        {validationErrors.password && <p className="text-red-500 text-xs mt-1">{validationErrors.password}</p>}
                                    </div>

                                    {/* Tombol Register */}
                                    <div className="mb-8">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex w-full px-5 py-3 font-semibold cursor-pointer items-center justify-center transition duration-300 ease-in-out rounded-md bg-primary hover:bg-primary/90 text-white shadow-md disabled:opacity-50"
                                        >
                                            {loading ? <span className="flex items-center gap-2">Signing Up... <Loader /></span> : "Sign Up"}
                                        </button>
                                    </div>
                                </form>

                                <p className="text-sm text-navyGray/70 dark:text-white/60">
                                    Already have an account?{" "}
                                    <Link href="/sign-in" className="text-primary hover:underline font-semibold ml-1">
                                        Sign In
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SignUp;