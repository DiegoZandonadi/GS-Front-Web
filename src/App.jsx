import { useState, useEffect } from 'react'
import profissionaisData from './data/profissionais.json'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'
import ProfessionalCard from './components/ProfessionalCard'
import Modal from './components/Modal'

function App() {
  const [profissionais, setProfissionais] = useState([])
  const [filteredProfissionais, setFilteredProfissionais] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    area: '',
    cidade: '',
    tecnologia: ''
  })
  const [selectedProfessional, setSelectedProfessional] = useState(null)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    try {
      // Garantir que profissionaisData é um array válido
      const data = Array.isArray(profissionaisData) ? profissionaisData : []
      console.log('Profissionais carregados:', data.length)
      setProfissionais(data)
      setFilteredProfissionais(data)
    } catch (error) {
      console.error('Erro ao carregar profissionais:', error)
      setProfissionais([])
      setFilteredProfissionais([])
    }
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    if (!profissionais || profissionais.length === 0) {
      setFilteredProfissionais([])
      return
    }

    let filtered = [...profissionais]

    // Filtro de busca
    if (searchTerm && searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase().trim()
      filtered = filtered.filter(prof => {
        if (!prof || !prof.nome || !prof.cargo) return false
        return (
          prof.nome.toLowerCase().includes(term) ||
          prof.cargo.toLowerCase().includes(term) ||
          (Array.isArray(prof.tecnologias) && 
           prof.tecnologias.some(tech => 
             tech && tech.toLowerCase().includes(term)
           ))
        )
      })
    }

    // Filtro de área
    if (filters.area && filters.area.trim() !== '') {
      filtered = filtered.filter(prof => 
        prof && prof.area === filters.area
      )
    }

    // Filtro de cidade
    if (filters.cidade && filters.cidade.trim() !== '') {
      filtered = filtered.filter(prof => 
        prof && prof.cidade === filters.cidade
      )
    }

    // Filtro de tecnologia
    if (filters.tecnologia && filters.tecnologia.trim() !== '') {
      filtered = filtered.filter(prof => 
        prof && 
        Array.isArray(prof.tecnologias) && 
        prof.tecnologias.includes(filters.tecnologia)
      )
    }

    console.log('Filtros aplicados:', { searchTerm, filters, resultCount: filtered.length })
    setFilteredProfissionais(filtered)
  }, [searchTerm, filters, profissionais])

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }))
  }

  const handleCardClick = (professional) => {
    setSelectedProfessional(professional)
  }

  const handleCloseModal = () => {
    setSelectedProfessional(null)
  }

  const handleRecommend = () => {
    if (selectedProfessional) {
      alert(`Recomendação enviada para ${selectedProfessional.nome}!`)
    }
  }

  const handleSendMessage = () => {
    if (selectedProfessional) {
      alert(`Mensagem enviada para ${selectedProfessional.nome}!`)
    }
  }

  // Obter valores únicos para filtros
  const areas = [...new Set(profissionais.map(p => p.area))].sort()
  const cidades = [...new Set(profissionais.map(p => p.cidade))].sort()
  const tecnologias = [...new Set(profissionais.flatMap(p => p.tecnologias))].sort()

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        
        <Filters
          areas={areas}
          cidades={cidades}
          tecnologias={tecnologias}
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        <div className="mt-4 mb-6">
          <p className="text-gray-700 dark:text-gray-300">
            <span className="font-semibold">{filteredProfissionais.length}</span> profissionais encontrados
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfissionais.map(profissional => (
            <ProfessionalCard
              key={profissional.id}
              profissional={profissional}
              onClick={() => handleCardClick(profissional)}
            />
          ))}
        </div>

        {filteredProfissionais.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Nenhum profissional encontrado com os filtros selecionados.
            </p>
          </div>
        )}
      </div>

      {selectedProfessional && (
        <Modal
          professional={selectedProfessional}
          onClose={handleCloseModal}
          onRecommend={handleRecommend}
          onSendMessage={handleSendMessage}
        />
      )}
    </div>
  )
}

export default App

