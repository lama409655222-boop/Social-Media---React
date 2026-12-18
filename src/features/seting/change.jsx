
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { changePasswordSchema } from "./apis/scheme";
import { Chang } from "./apis/Change";


export default function ChangePassword() {


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
    defaultValues: {
      password: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: Chang,
    onSuccess: (data) => {
     
      if (data?.token) {
        localStorage.setItem("Usertoken", data.token);
      }
      reset();
    },

  });

  function onSubmit(values) {


    mutate({password:values.password,newPassword:values.newPassword});
  }

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-10 px-4">
      <div className="mx-auto w-full max-w-[600px] rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-sm">
        {/* Header */}
        <div className="flex items-start gap-3.5 mb-6">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#1877f2]">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 leading-tight">
              Change Password
            </h1>
            <p className="mt-0.5 text-sm text-slate-500">
              Keep your account secure by using a strong password.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Current password */}
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Current password
            </label>
            <input
              type="password"
              placeholder="Enter current password"
              {...register("password")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          {/* New password */}
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              New password
            </label>
            <input
              type="password"
              placeholder="Enter new password"
              {...register("newPassword")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
            <p className="mt-1.5 text-xs text-slate-500">
              At least 8 characters with uppercase, lowercase, number, and special character.
            </p>
            {errors.newPassword && (
              <p className="mt-1 text-xs text-red-600">{errors.newPassword.message}</p>
            )}
          </div>

          {/* Confirm new password */}
          <div>
            <label className="mb-1.5 block text-sm font-bold text-slate-800">
              Confirm new password
            </label>
            <input
              type="password"
              placeholder="Re-enter new password"
              {...register("confirmPassword")}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>



          {/* Submit button */}
          <button
            type="submit"
            disabled={isPending || !isValid}
            className="mt-2 w-full rounded-xl bg-[#1877f2] py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#74b0fb]"
          >
            {isPending ? "Updating..." : "Update password"}
          </button>
        </form>
      </div>
    </div>
  );
}