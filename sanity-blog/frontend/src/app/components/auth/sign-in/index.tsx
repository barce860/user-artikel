"use client";

import Logo from "@/app/components/layout/logo";
import Link from "next/link";
import Loader from "@/app/components/shared/loader";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "./action "; // Menggunakan Server Action

const Signin = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState(""); 
    const [loginData, setLoginData] = useState({ email: "", password: "" });
    const [validationErrors, setValidationErrors] = useState({ email: "", password: "" });

    useEffect(() => {
        const storedUser = typeof window !== "undefined" ? localStorage.getItem("user") : null;
        if (storedUser) {
            router.push("/");
        }
    }, [router]);

    const validateForm = () => {
        let errors = { email: "", password: "" };
        let isValid = true;
        
        if (!loginData.email) { 
            errors.email = "Email is required."; 
            isValid = false; 
        }
        if (!loginData.password) { 
            errors.password = "Password is required."; 
            isValid = false; 
        }
        
        setValidationErrors(errors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerError(""); 
        
        if (!validateForm()) return;
        
        setLoading(true);
        
        try {
            const result = await loginAction({
                email: loginData.email,
                password: loginData.password
            });

            if (!result.success) {
                setServerError(result.message || "Gagal masuk.");
                return;
            }

            if (result.user) {
                localStorage.setItem("user", JSON.stringify({ user: result.user.email, name: result.user.name }));
                router.push("/");
            }
        } catch (error) {
            setServerError("Terjadi kesalahan. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section>
            <div className="relative w-full pt-44 pb-20 flex items-center justify-center dark:bg-baseInk">
                <div className="container">
                    <div className="-mx-4 flex flex-wrap">
                        <div className="w-full px-4">
                            <div className="dark:bg-surfaceDark relative shadow-xl mx-auto max-w-lg overflow-hidden rounded-md px-6 py-12 text-center sm:px-12 md:px-16">
                                <div className="mb-10 flex justify-center">
                                    <Logo />
                                </div>

                                {/* Alert Error Server */}
                                {serverError && (
                                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 text-sm rounded text-left">
                                        {serverError}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-5 text-left">
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                            className={`input-class ${validationErrors.email ? 'border-red-500' : 'border-stroke'} `}
                                        />
                                        {validationErrors.email && <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>}
                                    </div>
                                    <div className="mb-5 text-left">
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                            className={`input-class ${validationErrors.password ? 'border-red-500' : 'border-stroke'}`}
                                        />
                                        {validationErrors.password && <p className="text-red-500 text-sm mt-1">{validationErrors.password}</p>}
                                    </div>
                                    <div className="mb-9">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex w-full px-5 py-3 font-medium cursor-pointer items-center justify-center transition duration-500 ease-in-out rounded-md border border-black dark:border-white bg-black dark:bg-white hover:bg-transparent dark:hover:bg-transparent text-white dark:text-black hover:text-black dark:hover:text-white disabled:opacity-50"
                                        >
                                            Sign In {loading && <Loader />}
                                        </button>
                                    </div>
                                </form>

                                <Link href="/forgot-password" className="mb-1 inline-block text-navyGray dark:text-white/80 hover:text-black dark:hover:text-white">
                                    Forget Password?
                                </Link>
                                <p className="text-navyGray dark:text-white/80">
                                    Not a member yet?{" "}
                                    <Link href="/sign-up" className="text-navyGray dark:text-white/80 hover:text-black dark:hover:text-white font-medium">
                                        Sign Up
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

export default Signin;