import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { HiMail } from "react-icons/hi";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./Schema/login.schema";
import { toast } from "react-toastify";
import { useState } from "react";
import { signin } from "./apis/signin";
import { useNavigate } from "react-router-dom";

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

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handleData(userData) {
    setLoading(true);
    try {
      const { data } = await signin(userData);
      console.log("Login payload:", data);
      if (data?.success || data?.token) {
        toast.success("Logged in successfully");
        localStorage.setItem("Usertoken", JSON.stringify(data.token));
        localStorage.setItem("UserData", JSON.stringify(data.user));
        navigate("/feed");
      } else {
        toast.error(data?.message || "Login failed");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || error?.message || "Failed to log in"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h2 className="text-xl font-extrabold border-gray-950">
        Log in to Route Posts
      </h2>
      <span className="text-sm text-[#62748e]">
        Log in and continue your social journey.
      </span>

      <form
        onSubmit={handleSubmit(handleData)}
        noValidate
        className="flex max-w-md flex-col gap-4 mt-3"
      >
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

        <div>
          <div className="mb-2 block">
            <Label htmlFor="password">Your password</Label>
          </div>
          <TextInput
            id="password"
            {...register("password")}
            type="password"
            color={errors.password ? "failure" : "gray"}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Submit"}
        </Button>
      </form>
    </>
  );
}