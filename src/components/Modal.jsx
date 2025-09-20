export default function Modal({ usuario, onClose }) {
  if (!usuario) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full relative">
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        {/* Info del usuario */}
        <img
          src={usuario.foto}
          alt={usuario.nombre}
          className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
        />
        <h2 className="text-xl font-bold text-center">
          {usuario.nombre} {usuario.apellidos}
        </h2>
        <p className="text-gray-600 text-center">{usuario.perfil}</p>
        <p className="text-sm text-gray-500 text-center">{usuario.correo}</p>

        <div className="mt-4 p-3 bg-gray-100 rounded-lg">
          <h3 className="font-semibold">Intereses:</h3>
          <p className="text-gray-700">{usuario.intereses}</p>
        </div>
      </div>
    </div>
  )
}
