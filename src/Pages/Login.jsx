import React, { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import axios from "axios";
import { updateName } from "../redux/appSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response = await axios.post(
          "https://backend-sqn8.onrender.com/api/v1/login",
          values
        );

        if (response.data.status) {
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("user", JSON.stringify(response.data.user));

          dispatch(updateName(response.data.user.fullname));

          navigate("/home");
        } else {
          alert(response.data.message);
        }

        setLoading(false);
      } catch (error) {
        console.log(error);
        alert("Login failed");
        setLoading(false);
      }
    },

    validationSchema: yup.object({
      email: yup.string().email("Invalid email").required("Email is required"),
      password: yup.string().required("Password is required"),
    }),
  });

  return (
    <div className="container-fluid vh-100 bg-dark d-flex justify-content-center align-items-center">
      <div className="row w-100">
        
        {/* Left Brand Side */}
        <div className="col-md-6 d-none d-md-flex justify-content-center align-items-center text-light">
          <div>
            <h1 className="display-3 fw-bold">MOLLIS-LUXE</h1>
            <p className="lead">
              Premium Fashion • Exclusive Collections • Luxury Lifestyle
            </p>
          </div>
        </div>

        {/* Right Login Card */}
        <div className="col-md-6 bg-light p-5 rounded-start shadow-lg">
          <h3 className="fw-bold mb-4 text-center">Welcome Back</h3>
          <p className="text-center text-muted">
            Sign in to access your exclusive MOLLIS-LUXE account
          </p>

          <form onSubmit={formik.handleSubmit}>
            <div className="mt-4">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email address"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && (
                <small className="text-danger">{formik.errors.email}</small>
              )}
            </div>

            <div className="mt-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.password && (
                <small className="text-danger">{formik.errors.password}</small>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100 mt-4"
            >
              {loading ? "Signing In..." : "Enter MOLLIS-LUXE"}
            </button>

            <p className="text-center mt-3">
              New to MOLLIS-LUXE? <a href="/signup">Create an account</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
