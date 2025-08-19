// components/WaitlistForm.tsx
"use client";

import toast from "react-hot-toast";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { useMutation } from "@tanstack/react-query";

export default function WaitlistForm() {
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<WaitlistFormValues>({
        resolver: zodResolver(waitlistSchema),
    });

    // send data with useMutation
    const { mutate, isPending } = useMutation({
        mutationFn: async (data: WaitlistFormValues) => {
            const response = await fetch("https://dian-api-test.free.beeceptor.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("An error occurred while sending the data.");
            }

            return response.json();
        },
        // onSuccess will be called when the mutation is successful
        onSuccess: () => {
            console.log("Data sent successfully!");
            toast.success("Data sent successfully!");
            setIsSuccess(true); // set isSuccess to true and show success message
            reset(); // reset the form
        },
        // onError will be called when the mutation fails
        onError: (error) => {
            console.error("Error sending data: ", error);
            toast.error("An error occurred while sending the data.");
        },
    });

    // -- commented for learning
    // -------------------------------------------------------------------------
    // const onSubmit = async (data: WaitlistFormValues) => {
    //     console.log("Data form valid:", data);
    //     await new Promise((resolve) => setTimeout(resolve, 1000));
    //     alert(`Email "${data.email}" is valid and ready to be sent!`);
    // };

    // -------------------------------------------------------------------------

    const onSubmit = async (data: WaitlistFormValues) => {
        // call the mutate function with the form data is enough
        mutate(data);
    };

    if (isSuccess) {
        return (
            <div className="flex flex-col gap-4 w-full max-w-md mx-auto">
                <h2 className="text-2xl font-bold text-white mb-4">Thank you for joining our waiting list!</h2>
                <p className="text-lg text-slate-400 max-w-xl mb-8">
                    We will notify you when we launch.
                </p>
            </div>
        );
    }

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
            </div>

            <div className="flex gap-2">
                <div className="flex-grow">
                    <input
                        {...register("name")}
                        type="name"
                        placeholder="Input Your Name..."
                        className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    {errors.name && (
                        <p className="text-red-400 text-sm mt-1">
                            <ExclamationTriangleIcon className="w-4 h-4 inline-block mr-1" />
                            {errors.name.message}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    // disabled={isSubmitting} // -- commented for learning purpose
                    disabled={isPending} 
                    className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
                >
                    {/* {isSubmitting ? "Checking..." : "Waiting List"} // -- commented for learning purpose */} 
                    {isPending ? "Sending..." : "Waiting List"}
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