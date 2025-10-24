import { useState } from "react"
import { useMutation } from "@apollo/client"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { REGISTER } from "../graphql/operations.js"

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [registerMutation, { loading, error }] = useMutation(REGISTER, {
    onCompleted: () => navigate("/"),
  })

  async function onSubmit(e) {
    e.preventDefault()
    await registerMutation({ variables: form })
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full max-w-md">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold text-emerald-600 mb-3">Join Our Community</h1>
          <p className="text-lg text-slate-600">Start sharing your stories today</p>
        </motion.div>

        <motion.form
          variants={itemVariants}
          onSubmit={onSubmit}
          className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 space-y-6"
        >
          {/* Name Field */}
          <motion.div variants={itemVariants} className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
              placeholder="John Doe"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </motion.div>

          {/* Email Field */}
          <motion.div variants={itemVariants} className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((v) => ({ ...v, email: e.target.value }))}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </motion.div>

          {/* Password Field */}
          <motion.div variants={itemVariants} className="space-y-3">
            <label className="block text-sm font-semibold text-slate-700">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((v) => ({ ...v, password: e.target.value }))}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
            >
              {error.message}
            </motion.div>
          )}

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors mt-8"
          >
            {loading ? "Creating account..." : "Create Account"}
          </motion.button>
        </motion.form>

        <motion.div variants={itemVariants} className="text-center mt-8">
          <p className="text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
