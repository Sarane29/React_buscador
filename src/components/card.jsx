export default function Card({ usuario }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <div className="flex items-center mb-3">
        <img
          src={usuario.foto}
          alt={usuario.nombre}
          className="w-16 h-16 rounded-full object-cover border mr-4"
        />
        <div>
          <h2 className="text-lg font-semibold">
            {usuario.nombre} {usuario.apellidos}
          </h2>
          <p className="text-gray-600 text-sm">{usuario.perfil}</p>
          <p className="text-gray-500 text-sm">{usuario.correo}</p>
        </div>
      </div>
      <p className="text-gray-400 text-xs italic">
        Intereses: {usuario.intereses}
      </p>
    </div>
  )
}
