import { useState } from "react"

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState("")

  const handleChange = (e) => {
    const value = e.target.value
    setQuery(value)
    onSearch(value)
  }

  return (
    <div className="flex justify-center mb-6">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Buscar usuario..."
        className="w-80 p-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  )
}
