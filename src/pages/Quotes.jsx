import { useState, useEffect } from 'react'

function Quotes () {
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    fetch('https://seussology.info/api/quotes/random/10')
      .then(response => response.json())
      .then(json => setQuotes(json))
  }, [])

  return (
    <div>
      <h1>Quotes</h1>
      {quotes.map(quote => <p key={quote.id}>{quote.text}</p>)}
    </div>
  )
}

export default Quotes