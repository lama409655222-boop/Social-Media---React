import { Button, Select, TextInput } from "flowbite-react";
import {
  HiUser,
  HiAtSymbol,
  HiMail,
  HiGlobeAlt,
  HiCalendar,
  HiLockClosed,
} from "react-icons/hi";
import { useForm } from "react-hook-form";
import { registerSchema } from "./Schema/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { signup } from "./apis/signup";
import { toast } from "react-toastify";
import { useState } from "react";

const customInputTheme = {
  field: {
    icon: {
      svg: "h-5 w-5 text-slate-400 transition-colors duration-200 group-focus-within:text-blue-600",
    },
    input: {
      colors: {
        gray: "border-slate-300 bg-slate-50 text-slate-900 focus:border-blue-600 focus:ring-blue-600",
      },
    },
  },
};

const customSelectTheme = {
  field: {
    icon: {
      svg: "h-5 w-5 text-slate-400 transition-colors duration-200 group-focus-within:text-blue-600",
    },
    select: {
      colors: {
        gray: "border-slate-300 bg-slate-50 text-slate-900 focus:border-blue-600 focus:ring-blue-600",
      },
    },
  },
};

export default function Register({ onSuccess }) {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
  });

  async function handleData(userData) {
    setLoading(true);
    try {
      const payload = await signup(userData);
      if (payload?.success || payload?.token || payload?.message) {
        toast.success("Account created successfully");
        reset();
        onSuccess?.(payload);
      } else {
        toast.error("Could not create account");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to create account"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md bg-white">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Create a new account
        </h2>
        <p className="mt-1 text-sm text-[#62748e]">It is quick and easy.</p>
      </div>

      <form
        onSubmit={handleSubmit(handleData)}
        noValidate
        className="flex flex-col gap-3.5"
      >
        {/* الاسم الكامل */}
        <div className="group">
          <TextInput
            {...register("name")}
            id="fullname"
            type="text"
            icon={HiUser}
            placeholder="Full name"
            color={errors.name ? "failure" : "gray"}
            theme={customInputTheme}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* اسم المستخدم */}
        <div className="group">
          <TextInput
            {...register("username")}
            id="username"
            type="text"
            icon={HiAtSymbol}
            placeholder="Username"
            color={errors.username ? "failure" : "gray"}
            theme={customInputTheme}
          />
          {errors.username && (
            <p className="mt-1 text-sm text-red-600">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* البريد الإلكتروني */}
        <div className="group">
          <TextInput
            {...register("email")}
            id="email"
            type="email"
            icon={HiMail}
            placeholder="Email address"
            color={errors.email ? "failure" : "gray"}
            theme={customInputTheme}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* الجنس */}
        <div className="group">
          <Select
            {...register("gender")}
            id="gender"
            icon={HiGlobeAlt}
            color={errors.gender ? "failure" : "gray"}
            theme={customSelectTheme}
          >
            <option value="" disabled>
              Select gender
            </option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </Select>
          {errors.gender && (
            <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
          )}
        </div>

        {/* تاريخ الميلاد */}
        <div className="group">
          <TextInput
            {...register("dateOfBirth")}
            id="birthdate"
            type="date"
            icon={HiCalendar}
            color={errors.dateOfBirth ? "failure" : "gray"}
            theme={customInputTheme}
          />
          {errors.dateOfBirth && (
            <p className="mt-1 text-sm text-red-600">
              {errors.dateOfBirth.message}
            </p>
          )}
        </div>

        {/* كلمة المرور */}
        <div className="group relative">
          <TextInput
            {...register("password")}
            id="password"
            type="password"
            icon={HiLockClosed}
            placeholder="Password"
            color={errors.password ? "failure" : "gray"}
            theme={customInputTheme}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* تأكيد كلمة المرور */}
        <div className="group relative">
          <TextInput
            {...register("rePassword")}
            id="confirmPassword"
            type="password"
            icon={HiLockClosed}
            placeholder="Confirm password"
            color={errors.rePassword ? "failure" : "gray"}
            theme={customInputTheme}
          />
          {errors.rePassword && (
            <p className="mt-1 text-sm text-red-600">
              {errors.rePassword.message}
            </p>
          )}
        </div>

        {/* زر الإنشاء */}
        <Button
          type="submit"
          disabled={loading}
          className="mt-2 w-full bg-blue-600 font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
        >
          {loading ? "Creating Account..." : "Create New Account"}
        </Button>
      </form>
    </div>
  );
}