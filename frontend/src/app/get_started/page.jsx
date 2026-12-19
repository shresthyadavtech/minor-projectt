'use client';
import React from 'react';
import Link from 'next/link';

export default function GetStarted() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top bar */}
      <header className="h-16 border-b border-gray-200 bg-white px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center text-sm">
            ✦
          </span>
          APIHub
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-semibold text-gray-600 hover:text-gray-900">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg shadow-sm transition"
          >
            Create Account
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto py-12 px-6 flex-1">
        <div className="text-center mb-12">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full border border-indigo-200">
            Developer Documentation & Onboarding
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">
            Get Started with APIHub in 3 Simple Steps
          </h1>
          <p className="text-gray-600 text-lg mt-3 max-w-2xl mx-auto">
            Everything you need to discover, test, and integrate hundreds of production-ready APIs with a single unified key.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center mb-4">
              1
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Create an Account</h3>
            <p className="text-sm text-gray-600 mb-4">
              Sign up for free in seconds. No credit card required to start accessing free-tier APIs.
            </p>
            <Link
              href="/signup"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Sign up now →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 font-bold flex items-center justify-center mb-4">
              2
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Get Your API Key</h3>
            <p className="text-sm text-gray-600 mb-4">
              Generate your live API key from the dashboard and use it across any category on the marketplace.
            </p>
            <Link
              href="/login"
              className="text-sm font-semibold text-purple-600 hover:text-purple-800"
            >
              Go to login →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center mb-4">
              3
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Make Your First Call</h3>
            <p className="text-sm text-gray-600 mb-4">
              Copy ready-made code snippets for JavaScript, Python, or cURL and start building in minutes.
            </p>
            <Link
              href="/"
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              Explore APIs →
            </Link>
          </div>
        </div>

        {/* Quick Example */}
        <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-800">
            <span className="text-xs font-mono text-gray-400">bash — cURL Quickstart</span>
            <span className="text-xs px-2 py-0.5 rounded bg-green-900 text-green-300 font-mono">
              200 OK
            </span>
          </div>
          <pre className="font-mono text-sm text-indigo-300 overflow-x-auto">
{`# 1. Test the weather endpoint
curl -X GET "https://api.apihub.dev/v1/weather/current?city=NewYork" \\
  -H "Authorization: Bearer api_live_your_key_here"`}
          </pre>
        </div>

        {/* Action button */}
        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:brightness-110 transition"
          >
            ← Back to APIHub Marketplace
          </Link>
        </div>
      </main>
    </div>
  );
}

