// src/pages/Login.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import "./Login.css";

// ✅ Schemas
const loginSchema = z.object({
  username: z.string().min(5, "Username must be at least 5 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const registerSchema = z
  .object({
    username: z.string().min(5, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(8, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  // ✅ Select schema depending on form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
  });

  const toggleForm = (e) => {
    e.preventDefault();
    setIsLogin((prev) => !prev);
  };

  // ✅ Handle submit
  const onSubmit = (data) => {
    if (isLogin) {
      console.log("Login Data:", data);
      alert(`✅ Logged in as ${data.username}`);
    } else {
      console.log("Register Data:", data);
      alert(`🎉 Registered as ${data.username}`);
    }
  };

  return (
    <div>
      <div className="wrapper">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1>{isLogin ? "Login" : "Register"}</h1>

          {/* USERNAME */}
          <div className="input-box">
            <input type="text" placeholder="Username" {...register("username")} />
            <i className="bx bxs-user"></i>
          </div>
          {errors.username && (
            <p className="error-text">{errors.username.message}</p>
          )}

          {/* EMAIL (only in register) */}
          {!isLogin && (
            <>
              <div className="input-box">
                <input type="email" placeholder="Email" {...register("email")} />
                <i className="bx bxs-envelope"></i>
              </div>
              {errors.email && (
                <p className="error-text">{errors.email.message}</p>
              )}
            </>
          )}

          {/* PASSWORD */}
          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              {...register("password")}
            />
            <i className="bx bxs-lock-alt"></i>
          </div>
          {errors.password && (
            <p className="error-text">{errors.password.message}</p>
          )}

          {/* CONFIRM PASSWORD (only in register) */}
          {!isLogin && (
            <>
              <div className="input-box">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  {...register("confirmPassword")}
                />
                <i className="bx bxs-lock-alt"></i>
              </div>
              {errors.confirmPassword && (
                <p className="error-text">{errors.confirmPassword.message}</p>
              )}
            </>
          )}

          {/* Remember Me + Forgot (only in login) */}
          {isLogin && (
            <div className="remember-forgot">
              <label>
                <input type="checkbox" /> Remember Me
              </label>
              <a href="#">Forgot Password</a>
            </div>
          )}

          <button type="submit" className="btn">
            {isLogin ? "Login" : "Register"}
          </button>

          <div className="register-link">
            {isLogin ? (
              <p>
                Don't Have An Account?{" "}
                <a href="#" onClick={toggleForm}>
                  Register
                </a>
              </p>
            ) : (
              <p>
                Already Have An Account?{" "}
                <a href="#" onClick={toggleForm}>
                  Login
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
