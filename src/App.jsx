import { Routes, Route, Link } from 'react-router-dom'
import Books from './pages/Books'
import Book from './pages/Book'
import Quotes from './pages/Quotes'
import './App.css'

function App() {
  return (
    <>

    <nav>
      <Link to="/">Books</Link>
      <Link to="/quotes">Quotes</Link>

    </nav>
    <Routes>
      <Route path="/" element={<Books />} />
      <Route path="/books/:id" element={<Book />} />
      <Route path="/quotes" element={<Quotes />} />
    </Routes>
    </>
  )
}

export default App