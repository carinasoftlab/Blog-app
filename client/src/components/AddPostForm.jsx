


import { useState } from "react"
import { useMutation } from "@apollo/client"
import { motion } from "framer-motion"
import { ADD_POST, GET_POSTS, MY_POSTS } from "../graphql/operations.js"

export default function AddPostForm() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [addPost, { loading }] = useMutation(ADD_POST, {
    update(cache, { data }) {
      const newPost = data?.addPost
      if (!newPost) return
      const existing = cache.readQuery({ query: GET_POSTS })
      cache.writeQuery({ query: GET_POSTS, data: { posts: [newPost, ...(existing?.posts ?? [])] } })
      try {
        const existingMy = cache.readQuery({ query: MY_POSTS })
        cache.writeQuery({ query: MY_POSTS, data: { myPosts: [newPost, ...(existingMy?.myPosts ?? [])] } })
      } catch {}
    },
  })

  async function onSubmit(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    await addPost({ variables: { title: title.trim(), content: content.trim() } })
    setTitle("")
    setContent("")
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onSubmit={onSubmit}
      className="space-y-5"
    >
      {/* Title Input */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">Post Title</label>
        <motion.input
          whileFocus={{ scale: 1.01 }}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's on your mind?"
          maxLength={120}
          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
        />
        <p className="text-xs text-slate-600 text-right font-medium">
          {title.length}
          <span className="text-slate-400">/120</span>
        </p>
      </div>

      {/* Content Textarea */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">Content</label>
        <motion.textarea
          whileFocus={{ scale: 1.01 }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts, ideas, and stories..."
          rows={5}
          className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* Submit Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={loading || !title.trim() || !content.trim()}
        className="w-full py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? "Publishing..." : "Publish Post"}
      </motion.button>
    </motion.form>
  )
}
