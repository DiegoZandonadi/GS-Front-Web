function Modal({ professional, onClose, onRecommend, onSendMessage }) {
  if (!professional) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Perfil Profissional
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-6">
          {/* Header do perfil */}
          <div className="flex items-start gap-6 mb-6">
            <img
              src={professional.foto}
              alt={professional.nome}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {professional.nome}
              </h3>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">
                {professional.cargo}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                {professional.cidade}/{professional.estado} • {professional.area}
              </p>
            </div>
          </div>

          {/* Informações Pessoais e Acadêmicas */}
          <div className="mb-6">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Formação Acadêmica
            </h4>
            {professional.formacao.map((form, index) => (
              <div key={index} className="mb-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {form.curso}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {form.instituicao} • {form.ano}
                </p>
              </div>
            ))}
          </div>

          {/* Experiências e Habilidades Técnicas */}
          <div className="mb-6">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Experiências Profissionais
            </h4>
            {professional.experiencias.map((exp, index) => (
              <div key={index} className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {exp.cargo}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {exp.empresa}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {exp.periodo}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {exp.descricao}
                </p>
              </div>
            ))}
          </div>

          {/* Habilidades Técnicas */}
          <div className="mb-6">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Habilidades Técnicas
            </h4>
            <div className="flex flex-wrap gap-2">
              {professional.tecnologias.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="mb-6">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Soft Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {professional.softSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div className="mb-6">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Hobbies e Interesses
            </h4>
            <div className="flex flex-wrap gap-2">
              {professional.hobbies.map((hobby, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>

          {/* Botões de ação */}
          <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={onRecommend}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Recomendar profissional
            </button>
            <button
              onClick={onSendMessage}
              className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Enviar mensagem
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Modal

