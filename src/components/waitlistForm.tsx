// components/WaitlistForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";

export default function WaitlistForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<WaitlistFormValues>({
        resolver: zodResolver(waitlistSchema),
    });

    const onSubmit = async (data: WaitlistFormValues) => {
        console.log("Data form valid:", data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        alert(`Email "${data.email}" is valid and ready to be sent!`);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 w-full max-w-md mx-auto">
            <div className="flex gap-2">
                <div className="flex-grow">
                    <input
                        {...register("email")}
                        type="email"
                        placeholder="Input Your Email..."
                        className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.email && (
                        <p className="text-red-400 text-sm mt-1">
                            <ExclamationTriangleIcon className="w-4 h-4 inline-block mr-1" />
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
                >
                    {isSubmitting ? "Checking..." : "Waiting List"}
                </button>
            </div>            

            <div>
                <label className="flex items-center space-x-2">
                    <input
                        {...register("terms")}
                        type="checkbox"
                        className="w-4 h-4 accent-indigo-600"
                    />
                    <span className="text-slate-300 text-sm">
                        I agree to the <a href="/terms" className="text-indigo-400 underline">Terms & Conditions</a>
                    </span>
                </label>
                
                {errors.terms && (
                    <p className="text-red-400 text-sm mt-1">
                        <ExclamationTriangleIcon className="w-4 h-4 inline-block mr-1" />
                        {errors.terms.message}
                    </p>
                )}
            </div>
        </form>
    );
}