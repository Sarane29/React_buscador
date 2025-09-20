import { useEffect, useState } from "react"
import axios from "axios"
import Card from "./components/card"
import SearchInput from "./components/searchinput"
import Loader from "./components/Loader"
import Modal from "./components/Modal"

export default function App() {
  const [usuarios, setUsuarios] = useState([])
  const [filtrados, setFiltrados] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null) // 👈 usuario seleccionado

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const res = await axios.get("http://localhost:8000/usuarios")
        setUsuarios(res.data)
        setFiltrados(res.data)
      } catch (err) {
        console.error("Error al cargar usuarios:", err)
        setError(err.message)
      }
    }
    fetchUsuarios()
  }, [])

  const handleSearch = (query) => {
    setLoading(true)
    setTimeout(() => {
      const results = usuarios.filter((usuario) =>
        usuario.nombre.toLowerCase().includes(query.toLowerCase())
      )
      setFiltrados(results)
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50 relative">
      <h1 className="text-3xl font-bold text-center mb-6">
        BUSCADOR DE USUARIOS
      </h1>

      <div className="max-w-md mx-auto mb-6">
        <SearchInput onSearch={handleSearch} />
      </div>

      {error && <p className="text-center text-red-500">⚠️ {error}</p>}

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filtrados.length > 0 ? (
            filtrados.map((usuario) => (
              <div key={usuario.id} onClick={() => setSelectedUser(usuario)}>
                <Card usuario={usuario} />
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 col-span-full">
              No se encontraron usuarios
            </p>
          )}
        </div>
      )}

      {/* Modal */}
      {selectedUser && (
        <Modal usuario={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  )
}
