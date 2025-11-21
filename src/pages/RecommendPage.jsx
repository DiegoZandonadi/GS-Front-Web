import { useLocation, useNavigate } from 'react-router-dom'

function RecommendPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const professional = location.state?.professional

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = {
      profissional: professional?.nome,
      recomendadoPara: formData.get('recomendadoPara'),
      mensagem: formData.get('mensagem'),
      email: formData.get('email')
    }
    
    // Aqui você pode fazer uma chamada à API ou salvar os dados
    console.log('Dados da recomendação:', data)
    alert(`Recomendação enviada com sucesso para ${data.recomendadoPara}!`)
    navigate('/')
  }

  if (!professional) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Nenhum profissional selecionado.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Voltar para a lista
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
            <img
              src={professional.foto}
              alt={professional.nome}
              className="w-20 h-20 rounded-full object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                Recomendar {professional.nome}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {professional.cargo} • {professional.cidade}/{professional.estado}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="recomendadoPara" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recomendar para *
              </label>
              <input
                type="text"
                id="recomendadoPara"
                name="recomendadoPara"
                required
                placeholder="Nome da empresa ou pessoa"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                E-mail do destinatário *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="email@exemplo.com"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>

            <div>
              <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mensagem de recomendação *
              </label>
              <textarea
                id="mensagem"
                name="mensagem"
                required
                rows="6"
                placeholder="Escreva uma mensagem explicando por que você está recomendando este profissional..."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
              />
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">Informações do profissional:</h3>
              <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
                <li><strong>Nome:</strong> {professional.nome}</li>
                <li><strong>Cargo:</strong> {professional.cargo}</li>
                <li><strong>Localização:</strong> {professional.cidade}/{professional.estado}</li>
                <li><strong>Área:</strong> {professional.area}</li>
                <li><strong>Tecnologias:</strong> {professional.tecnologias?.slice(0, 5).join(', ')}</li>
              </ul>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Enviar Recomendação
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default RecommendPage

