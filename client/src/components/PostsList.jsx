import { useQuery } from "@apollo/client"
import { motion } from "framer-motion"
import { GET_POSTS } from "../graphql/operations.js"

export default function PostsList() {
  const { data, loading, error } = useQuery(GET_POSTS)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
      >
        {error.message}
      </motion.div>
    )
  }

  const posts = data?.posts ?? []

  if (posts.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
        <p className="text-slate-600">No posts yet. Be the first to share!</p>
      </motion.div>
    )
  }

  return (
    <motion.ul
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1 }}
      className="space-y-4 max-h-[60vh] overflow-y-auto pr-2"
    >
      {posts.map((post, index) => (
        <motion.li
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -4 }}
          className="p-6 bg-slate-50 border border-slate-200 rounded-xl hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-slate-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
              {post.title}
            </h3>
            {post.author && (
              <p className="text-sm text-slate-600 font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                by {post.author.name}
              </p>
            )}
            <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{post.content}</p>
            <div className="flex items-center justify-between pt-3 border-t border-slate-200">
              <time className="text-xs text-slate-500">
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
              {/* <span className="text-xs font-semibold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Read →
              </span> */}
            </div>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  )
}
