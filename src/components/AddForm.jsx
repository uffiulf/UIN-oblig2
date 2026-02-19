import { useState } from 'react'

export default function AddForm({ onAddItem }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim() || !amount) {
      setError('Både varenavn og antall må fylles ut!')
      return
    }

    onAddItem(title, amount)

    setTitle('')
    setAmount('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <label htmlFor="vare-input">Vare:</label>
        <input
          id="vare-input"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="f.eks. Brød"
        />
        <label htmlFor="antall-input">Antall:</label>
        <input
          id="antall-input"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Antall"
          min="1"
        />

        <button type="submit">Legg til vare</button>
        {error && <p className='error-message'>{error}</p>}
      </fieldset>
    </form>
  )
}
