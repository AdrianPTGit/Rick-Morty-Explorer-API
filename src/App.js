// ==========================
// src/App.js
// ==========================

// Importamos React y algunos hooks necesarios
import React, { useState, useEffect, useRef } from 'react'

// Importamos un hook personalizado para hacer fetch de datos
import useFetch from './hooks/useFetch'

// Importamos componentes que muestran listas de episodios, personajes y un tooltip
import EpisodeList from './components/EpisodeList'
import CharacterList from './components/CharacterList'
import Tooltip from './components/Tooltip'

// Importamos estilos CSS
import "./App.css";

// Componente principal de la aplicación
export default function App() {
  // Desestructuramos la función request del hook useFetch
  const { request } = useFetch()

  // Estado para la búsqueda de episodios
  const [query, setQuery] = useState('')

  // Estado para limitar el número de resultados mostrados
  const [limit, setLimit] = useState(5)

  // Estado para almacenar la lista de episodios obtenidos
  const [episodes, setEpisodes] = useState([])

  // Estado para almacenar la lista de personajes obtenidos
  const [characters, setCharacters] = useState([])

  // Estado para almacenar los episodios de un personaje seleccionado
  const [characterEpisodes, setCharacterEpisodes] = useState([])

  // Estado para el episodio actualmente seleccionado
  const [currentEpisode, setCurrentEpisode] = useState(null)

  // Estado para el personaje actualmente seleccionado
  const [currentCharacter, setCurrentCharacter] = useState(null)

  // Estado para el elemento sobre el que se hace hover (para tooltip)
  const [hoverItem, setHoverItem] = useState(null)

  // Estado para la posición del ratón (para mostrar tooltip)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })


  // ==========================
  // Buscar episodios en la API
  // ==========================
  useEffect(() => {
    // Si no hay texto en la búsqueda, vaciamos la lista de episodios
    if (!query) return setEpisodes([])

    // Usamos un temporizador para evitar hacer fetch en cada tecla pulsada
    const timer = setTimeout(async () => {
      try {
        const url = `https://rickandmortyapi.com/api/episode/?name=${query}`
        const data = await request(url)

        // Guardamos solo hasta el número de resultados definido por 'limit'
        setEpisodes(data.results.slice(0, limit) || [])
      } catch (err) {
        setEpisodes([]) // Si hay error, vaciamos la lista
      }
    }, 300) // Esperamos 300ms después de escribir

    // Limpiamos el temporizador si query o limit cambian
    return () => clearTimeout(timer)
  }, [query, limit, request])


  // ==========================
  // Seleccionar un episodio
  // ==========================
  async function selectEpisode(ep) {
    setCurrentEpisode(ep) // Guardamos el episodio seleccionado
    setCurrentCharacter(null) // Limpiamos personaje seleccionado

    // Obtenemos los datos de los personajes del episodio
    const data = await Promise.all(ep.characters.map(url => request(url)))
    setCharacters(data.slice(0, limit)) // Limitamos los resultados
  }


  // ==========================
  // Seleccionar un personaje
  // ==========================
  async function selectCharacter(ch) {
    setCurrentCharacter(ch) // Guardamos personaje seleccionado
    setCurrentEpisode(null) // Limpiamos episodio seleccionado

    // Obtenemos los episodios en los que aparece el personaje
    const data = await Promise.all(ch.episode.map(url => request(url)))
    setCharacterEpisodes(data.slice(0, limit)) // Limitamos los resultados
  }


  // ==========================
  // Manejar hover sobre un elemento (para tooltip)
  // ==========================
  function handleHover(item, e) {
    if (!item) return setHoverItem(null) // Si no hay elemento, ocultamos tooltip
    setHoverItem(item) // Guardamos el elemento sobre el que se hace hover
    setMousePos({ x: e.clientX + 10, y: e.clientY + 10 }) // Guardamos posición del ratón
  }


  // ==========================
  // Renderizado del componente
  // ==========================
  return (
    <div className="container">
      <h1>Rick & Morty Explorer</h1>

      {/* Controles de búsqueda y filtrado */}
      <div className="controls">
        {/* Input para buscar episodios */}
        <input
          type="text"
          placeholder="Buscar episodios..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        {/* Selector de límite de resultados */}
        <select value={limit} onChange={e => setLimit(Number(e.target.value))}>
          <option value={3}>3</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>

        {/* Botón para resetear selección */}
        <button onClick={() => {
          setCurrentEpisode(null)
          setCurrentCharacter(null)
        }}>Reset</button>
      </div>

      {/* ==========================
          Listados dinámicos según selección
      ========================== */}
      {/* Si no hay episodio ni personaje seleccionado, mostramos episodios */}
      {!currentEpisode && !currentCharacter && (
        <EpisodeList episodes={episodes} onSelect={selectEpisode} onHover={handleHover} />
      )}

      {/* Si hay episodio seleccionado, mostramos personajes */}
      {currentEpisode && (
        <CharacterList characters={characters} onSelect={selectCharacter} onHover={handleHover} />
      )}

      {/* Si hay personaje seleccionado, mostramos episodios del personaje */}
      {currentCharacter && (
        <EpisodeList episodes={characterEpisodes} onSelect={selectEpisode} onHover={handleHover} />
      )}

      {/* Tooltip */}
      <Tooltip item={hoverItem} position={mousePos} />
    </div>
  )
}
