import axios from "axios";
import { useFormik } from "formik";
import React, { useState } from "react";
import * as yup from "yup";
import { useNavigate } from "react-router-dom"; // Add this import
import { useDispatch } from "react-redux"; // Add this import
import { updateName } from "../redux/appSlice"; // Add this import

const Signup = () => {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const navigate = useNavigate(); // Add this
  const dispatch = useDispatch(); // Add this

  const handleImage = (e) => {
    const picture = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(picture);
    reader.onloadend = () => {
      setImage(reader.result);
    };
  };

  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },

    onSubmit: async (values) => {
      try {
        setLoading(true);
        const response = await axios.post(
          "https://backend-sqn8.onrender.com/api/v1/signUp",
          {
            profilePicture: image,
            ...values,
          }
        );

        if (response.data.status) {
          // AUTO-LOGIN THE USER AFTER SIGNUP
          const { user, token } = response.data;
          
          // Save to localStorage
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify({
            id: user._id || user.id,
            email: user.email,
            fullname: user.firstName + " " + user.lastName,
            isAdmin: user.isAdmin || false
          }));
          
          // Update Redux store
          dispatch(updateName(user.firstName + " " + user.lastName));
          
          alert("Welcome to MOLLIS-LUXE ✨ Account created successfully!");
          
          // Redirect to home page
          navigate("/");
        } else {
          alert(response.data.message || "Signup failed");
        }
        setLoading(false);
      } catch (error) {
        console.error("Signup error:", error);
        alert(error.response?.data?.message || error.message || "Signup failed");
        setLoading(false);
      }
    },

    validationSchema: yup.object({
      firstName: yup.string().required("First name is required"),
      lastName: yup.string().required("Last name is required"),
      email: yup.string().email("Invalid email").required("Email is required"),
      password: yup
        .string()
        .min(8, "Min 8 characters")
        .matches(/[A-Z]/, "One uppercase letter")
        .matches(/\d/, "One number")
        .matches(/[@$!%*#?&]/, "One special character")
        .required("Password is required"),
    }),
  });

  return (
    <div className="container-fluid vh-100 bg-dark d-flex justify-content-center align-items-center">
      <div className="row w-100">
        <div className="col-md-6 d-none d-md-flex justify-content-center align-items-center text-light">
          <div>
            <h1 className="display-3 fw-bold">MOLLIS-LUXE</h1>
            <p className="lead">
              Premium Fashion • Exclusive Collections • Luxury Lifestyle
            </p>
          </div>
        </div>

        <div className="col-md-6 bg-light p-5 rounded-start shadow-lg">
          <h3 className="fw-bold mb-4 text-center">Create Your Account</h3>
          <p className="text-center text-muted mb-4">
            Join our exclusive luxury fashion community
          </p>

          <form onSubmit={formik.handleSubmit}>
            <div className="text-center mb-3">
              <img
                src={image || "https://via.placeholder.com/100"}
                alt="Profile"
                className="rounded-circle border"
                width="100"
                height="100"
                style={{ objectFit: "cover" }}
              />
              <input
                type="file"
                className="form-control mt-2"
                accept="image/*"
                onChange={handleImage}
              />
              <small className="text-muted">Optional profile picture</small>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="firstName"
                  className="form-control"
                  placeholder="First Name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.firstName}
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <small className="text-danger">
                    {formik.errors.firstName}
                  </small>
                )}
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="lastName"
                  className="form-control"
                  placeholder="Last Name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.lastName}
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <small className="text-danger">
                    {formik.errors.lastName}
                  </small>
                )}
              </div>
            </div>

            <div className="mb-3">
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Email Address"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
              />
              {formik.touched.email && formik.errors.email && (
                <small className="text-danger">{formik.errors.email}</small>
              )}
            </div>

            <div className="mb-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Create Password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
              />
              {formik.touched.password && formik.errors.password && (
                <small className="text-danger">
                  {formik.errors.password}
                </small>
              )}
              <small className="text-muted">
                Must contain: 8+ chars, uppercase, number, special character
              </small>
            </div>

            <button
              type="submit"
              className="btn btn-dark w-100 mt-4 py-3"
              disabled={loading}
              style={{
                background: loading ? '#6c757d' : '#212529',
                border: 'none'
              }}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Creating Account...
                </>
              ) : (
                "Join MOLLIS-LUXE"
              )}
            </button>

            <p className="text-center mt-3">
              Already have an account? <a href="/login" className="text-decoration-none fw-bold">Login here</a>
            </p>
            
            <div className="alert alert-info mt-3 small" role="alert">
              <i className="fas fa-info-circle me-2"></i>
              You'll be automatically logged in after successful signup
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;