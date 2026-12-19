'use client';
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';

const SignupSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name is too long')
    .required('Full Name is required'),
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email address is required'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
    .matches(/[a-z]/, 'At least one lowercase letter is required')
    .matches(/[A-Z]/, 'At least one uppercase letter is required')
    .matches(/[0-9]/, 'At least one number is required'),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),
  terms: Yup.boolean().oneOf([true], 'You must accept the terms and conditions'),
});

const Signup = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const signupForm = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
    validationSchema: SignupSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await axios.post('http://localhost:5000/user/add', {
          name: values.name.trim(),
          email: values.email.trim().toLowerCase(),
          password: values.password,
        });

        toast.success('🎉 Account created successfully! Redirecting to login...');
        setTimeout(() => {
          router.push('/login');
        }, 1500);
      } catch (error) {
        console.error('Signup error:', error);
        const errorMsg =
          error.response?.data?.message ||
          error.response?.data?.massage ||
          'Failed to create account. Make sure backend is running.';
        toast.error(errorMsg);
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleGoogleSignup = () => {
    toast('Google Sign-In is coming soon! Please sign up with your email.', {
      icon: '🚀',
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen w-full flex justify-center items-center py-10 px-4">
      <Toaster position="top-right" />

      <div className="max-w-lg w-full mx-auto bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-black mb-1">
            <span className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-lg">✦</span>
            APIHub
          </Link>
          <p className="text-white/80 text-sm">Join the marketplace for world-class APIs</p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Create an Account</h2>
            <p className="mt-1 text-sm text-gray-600">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Sign in here
              </Link>
            </p>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignup}
            className="w-full py-2.5 px-4 inline-flex justify-center items-center gap-x-3 text-sm font-medium rounded-xl bg-white border border-gray-300 text-gray-700 shadow-sm hover:bg-gray-50 transition cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 46 47" fill="none">
              <path d="M46 24.0287C46 22.09 45.8533 20.68 45.5013 19.2112H23.4694V27.9356H36.4069C36.1429 30.1094 34.7347 33.37 31.5957 35.5731L31.5663 35.8669L38.5191 41.2719L38.9885 41.3306C43.4477 37.2181 46 31.1669 46 24.0287Z" fill="#4285F4" />
              <path d="M23.4694 47C29.8061 47 35.1161 44.9144 39.0179 41.3012L31.625 35.5437C29.6301 36.9244 26.9898 37.8937 23.4987 37.8937C17.2793 37.8937 12.0281 33.7812 10.1505 28.1412L9.88649 28.1706L2.61097 33.7812L2.52296 34.0456C6.36608 41.7125 14.287 47 23.4694 47Z" fill="#34A853" />
              <path d="M10.1212 28.1413C9.62245 26.6725 9.32908 25.1156 9.32908 23.5C9.32908 21.8844 9.62245 20.3275 10.0918 18.8588V18.5356L2.75765 12.8369L2.52296 12.9544C0.909439 16.1269 0 19.7106 0 23.5C0 27.2894 0.909439 30.8731 2.49362 34.0456L10.1212 28.1413Z" fill="#FBBC05" />
              <path d="M23.4694 9.07688C27.8699 9.07688 30.8622 10.9863 32.5344 12.5725L39.1645 6.11C35.0867 2.32063 29.8061 0 23.4694 0C14.287 0 6.36607 5.2875 2.49362 12.9544L10.0918 18.8588C11.9987 13.1894 17.25 9.07688 23.4694 9.07688Z" fill="#EB4335" />
            </svg>
            Sign up with Google
          </button>

          <div className="py-4 flex items-center text-xs text-gray-400 uppercase before:flex-1 before:border-t before:border-gray-200 before:me-4 after:flex-1 after:border-t after:border-gray-200 after:ms-4">
            Or register with email
          </div>

          {/* Form */}
          <form onSubmit={signupForm.handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                onChange={signupForm.handleChange}
                onBlur={signupForm.handleBlur}
                value={signupForm.values.name}
                className={`py-2.5 px-4 block w-full rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                  signupForm.errors.name && signupForm.touched.name
                    ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                    : 'border-gray-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600'
                }`}
              />
              {signupForm.errors.name && signupForm.touched.name && (
                <p className="text-xs text-red-600 mt-1">{signupForm.errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="developer@example.com"
                onChange={signupForm.handleChange}
                onBlur={signupForm.handleBlur}
                value={signupForm.values.email}
                className={`py-2.5 px-4 block w-full rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                  signupForm.errors.email && signupForm.touched.email
                    ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                    : 'border-gray-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600'
                }`}
              />
              {signupForm.errors.email && signupForm.touched.email && (
                <p className="text-xs text-red-600 mt-1">{signupForm.errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  placeholder="Min. 6 chars (letters & numbers)"
                  onChange={signupForm.handleChange}
                  onBlur={signupForm.handleBlur}
                  value={signupForm.values.password}
                  className={`py-2.5 px-4 pr-12 block w-full rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                    signupForm.errors.password && signupForm.touched.password
                      ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                      : 'border-gray-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {signupForm.errors.password && signupForm.touched.password && (
                <p className="text-xs text-red-600 mt-1">{signupForm.errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Re-enter password"
                  onChange={signupForm.handleChange}
                  onBlur={signupForm.handleBlur}
                  value={signupForm.values.confirmPassword}
                  className={`py-2.5 px-4 pr-12 block w-full rounded-xl border text-sm text-gray-800 placeholder-gray-400 focus:outline-none transition ${
                    signupForm.errors.confirmPassword && signupForm.touched.confirmPassword
                      ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500'
                      : 'border-gray-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {signupForm.errors.confirmPassword && signupForm.touched.confirmPassword && (
                <p className="text-xs text-red-600 mt-1">{signupForm.errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms checkbox */}
            <div>
              <div className="flex items-center">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  onChange={signupForm.handleChange}
                  onBlur={signupForm.handleBlur}
                  checked={signupForm.values.terms}
                  className="size-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
                />
                <label htmlFor="terms" className="ms-2 text-xs text-gray-600">
                  I agree to the{' '}
                  <span className="text-indigo-600 hover:underline cursor-pointer">
                    Terms of Service
                  </span>{' '}
                  and{' '}
                  <span className="text-indigo-600 hover:underline cursor-pointer">
                    Privacy Policy
                  </span>
                </label>
              </div>
              {signupForm.errors.terms && signupForm.touched.terms && (
                <p className="text-xs text-red-600 mt-1">{signupForm.errors.terms}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={signupForm.isSubmitting}
              className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-semibold rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md transition disabled:opacity-50 cursor-pointer"
            >
              {signupForm.isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-xs text-gray-500 hover:text-gray-800 transition">
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
