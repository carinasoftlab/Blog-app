import { useMemo } from 'react'
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, useQuery } from '@apollo/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar.jsx'
import Landing from './pages/Landing.jsx'
import LoginPage from './pages/Login.jsx'
import RegisterPage from './pages/Register.jsx'
import MyPosts from './pages/MyPosts.jsx'
import { ME } from './graphql/operations.js'

export default function App() {
  const uri = import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:4000/graphql'
  const client = useMemo(() => new ApolloClient({
    link: new HttpLink({ uri, credentials: 'include' }),
    cache: new InMemoryCache()
  }), [uri])

  return (
    <ApolloProvider client={client}>
      <BrowserRouter>
        <div className="max-w-5xl mx-auto p-6">
          <NavBar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/me" element={<RequireAuth><MyPosts /></RequireAuth>} />
          </Routes>
        </div>
      </BrowserRouter>
    </ApolloProvider>
  )
}

function RequireAuth({ children }) {
  const { data, loading } = useQuery(ME, { fetchPolicy: 'cache-and-network' })
  if (loading) return <div className="text-slate-400">Loading...</div>
  if (!data?.me) return <Navigate to="/login" replace />
  return children
}



