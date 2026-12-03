import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

function Book () {
  const params = useParams()
  const [book, setBook] = useState({})

  useEffect(() => {
    fetch('https://seussology.info/api/books/' + params.id)
      .then(response => response.json())
      .then(json => setBook(json))
  }, [])

  return (
    <div>
      <h1>{book.title}</h1>
      <img src={book.image} alt={book.title} width="250" />
      <p>{book.description}</p>
    </div>
  )
}

export default Book