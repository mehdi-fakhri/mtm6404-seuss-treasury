import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Books () {
  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/books')
      .then(response => response.json())
      .then(json => setBooks(json))
  }, [])

  return (
    <div>
      {books.map(book => (
        <Link key={book.id} to={'/books/' + book.id}>
          <img src={book.image} alt={book.title} width="150" />
        </Link>
      ))}
    </div>
  )
}

export default Books