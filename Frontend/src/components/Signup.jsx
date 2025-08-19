import React from 'react'
import { useForm } from "react-hook-form"
import axios from "axios"

export default function Signup() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const password = watch("password", "");
    const confirmPassword = watch("confirmpassword", "");
    const validatePasswordMatch = (value) => {
        return value === password || "Password don't matched"
    };

    const onSubmit = async (data) => {
        const userInfo = {
            name: data.name,
            email: data.email,
            password: data.password,
            confirmPassword: data.confirmPassword

        };
        axios.post("http://localhost:8000/user/signup", userInfo)
        .then((response) => {
            console.log(response.data);
            if(response.data){
                alert("Signup Successfully! you can now log in");
            }
            localStorage.setItem("messnger", JSON.stringify(response.data));
        })
        .catch((e) =>{
            if(e.response){
                alert("Error" + e.response.data.error);
            }
        })
    }
    

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex justify-center items-center w-full min-h-screen bg-blue-950 px-5 py-5">
                    <div className="xl:max-w-7xl bg-white drop-shadow-xl border border-black/20 w-full rounded-md flex justify-between items-stretch px-5 xl:px-5 py-5">
                        
                        {/* Left image section */}
                        <div className="sm:w-[60%] lg:w-[50%] bg-cover bg-center items-center justify-center hidden md:flex">
                            <img
                                src="https://png.pngtree.com/png-vector/20220526/ourmid/pngtree-online-registration-or-sign-up-login-for-account-on-smartphone-app-png-image_4740863.png"
                                alt="login"
                                className="h-[500px]"
                            />
                        </div>

                        {/* Right form section */}
                        <div className="mx-auto w-full lg:w-1/2 md:p-10 py-5 md:py-0">
                            <h1 className="text-center text-2xl sm:text-3xl font-semibold text-[#4A07DA]">
                                Create a new Account
                            </h1>
                            <h2 className="text-center text-xl sm:text-lg font-semibold text-[#4A07DA]">
                                It's free and always will be
                            </h2>

                            <div className="w-full mt-5 sm:mt-8">
                                <div className="mx-auto w-full sm:max-w-md md:max-w-lg flex flex-col gap-5">
                                    
                                    {/* Name */}
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <input
                                            type="text"
                                            placeholder="Enter Your Name"
                                            {...register('name', { required: true })}
                                            className="input input-bordered input-primary w-full text-white placeholder:text-white/70 bg-sky-800"
                                        />
                                    </div>
                                    {errors.name && <span className="text-red-500">**Name is required</span>}

                                    {/* Email */}
                                    <input
                                        type="email"
                                        placeholder="Enter Your Email"
                                        {...register('email', { required: true })}
                                        className="input input-bordered input-primary w-full text-white placeholder:text-white/70 bg-sky-800"
                                    />
                                    {errors.email && <span className="text-red-500">**Email is required</span>}

                                    {/* Password */}
                                    <input
                                        type="password"
                                        placeholder="Enter Your Password"
                                        {...register('password', { required: true })}
                                        className="input input-bordered input-primary w-full text-white placeholder:text-white/70 bg-sky-800"
                                    />
                                    {errors.password && <span className="text-red-500">**Password is required</span>}

                                    {/* Confirm Password */}
                                    <input
                                        type="password"
                                        placeholder="Confirm Password"
                                        {...register('confirmPassword', { required: true, validate: validatePasswordMatch, })}
                                        className="input input-bordered input-primary w-full text-white placeholder:text-white/70 bg-sky-800"
                                    />
                                    {errors.confirmPassword && <span className="text-red-500">**{errors.confirmPassword.message}</span>}

                                    {/* Buttons */}
                                    <div className="flex flex-col md:flex-row gap-2 md:gap-4 justify-center items-center">
                                        <button type="submit" className="btn btn-active btn-primary btn-block max-w-[200px]">
                                            Sign Up
                                        </button>
                                        <button type="button" className="btn btn-outline btn-primary btn-block max-w-[200px]">
                                            Sign In
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <h5 className="text-center text-xl sm:text-xl font-semibold text-red-800 m-12">
                                "Send Messages Safely and Securely by Halio"
                            </h5>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}
