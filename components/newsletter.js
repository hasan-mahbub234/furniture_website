"use client"

import { useState } from "react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section className="py-24 px-6 bg-black text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">Subscribe to LUXE</h2>
          <p className="text-xl text-gray-400">
            Get exclusive access to new collections, design tips, and special offers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <div className="flex-1 relative group">
            {/* Snake border background */}
            <div className="absolute -inset-[2px] bg-gradient-to-r from-white/20 via-white/40 to-white/20 rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="relative w-full px-6 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            {submitted ? "✓ Subscribed" : "Subscribe"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-4">We respect your privacy. Unsubscribe at any time.</p>
      </div>
    </section>
  )
}
