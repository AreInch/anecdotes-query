export const getAnecdotes = async () => {
  const res = await fetch('http://localhost:3001/anecdotes')
  if (!res.ok) throw new Error('Server error')
  return res.json()
}

export const createAnecdote = async (newAnecdote) => {
  const res = await fetch('http://localhost:3001/anecdotes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newAnecdote),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.error)
  }
  return res.json()
}

export const voteAnecdote = async (anecdote) => {
  const updated = { ...anecdote, votes: anecdote.votes + 1 }

  const res = await fetch(`http://localhost:3001/anecdotes/${anecdote.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updated),
  })

  if (!res.ok) throw new Error('Failed to vote anecdote')
  return res.json()
}