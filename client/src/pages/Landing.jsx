import { motion } from "framer-motion"
import { Link } from 'react-router-dom'
import { useQuery } from '@apollo/client'
import { ME } from '../graphql/operations.js'
import AddPostForm from '../components/AddPostForm.jsx'
import PostsList from '../components/PostsList.jsx'


export default function Landing() {
  const { data } = useQuery(ME, { fetchPolicy: "cache-and-network" })
  const isAuthed = !!data?.me

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
         
     
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Create Post Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h2 className="text-2xl font-serif font-bold text-emerald-600 mb-6">Create a Post</h2>

              {isAuthed ? (
                <AddPostForm />
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <p className="text-slate-600 leading-relaxed">
                    Sign in to share your thoughts and connect with our community.
                  </p>
                  <div className="space-y-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/login"
                        className="block w-full px-4 py-3 text-center rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
                      >
                        Sign In
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/register"
                        className="block w-full px-4 py-3 text-center rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                      >
                        Create Account
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Posts List Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
              <h2 className="text-2xl font-serif font-bold text-emerald-600 mb-6">Latest Stories</h2>
              <PostsList />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
