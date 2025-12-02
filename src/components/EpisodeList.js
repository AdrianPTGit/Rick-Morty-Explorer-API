// ==========================
// src/components/EpisodeList.js
// ==========================

// Importamos React
import React from 'react'

// Componente que muestra una lista de episodios en tarjetas
// Recibe props:
// - episodes: array de episodios a mostrar
// - onSelect: función para manejar clic en "Ver personajes"
// - onHover: función para manejar hover sobre la tarjeta
export default function EpisodeList({ episodes, onSelect, onHover }) {
    return (
        <div className="grid">
            {/* Iteramos sobre la lista de episodios */}
            {episodes.map(ep => (
                <article
                    key={ep.id} // Clave única para cada episodio
                    className="card" // Clase CSS para estilo de tarjeta
                    onMouseEnter={(e) => onHover(ep, e)} // Mostrar tooltip al entrar
                    onMouseLeave={() => onHover(null)} // Ocultar tooltip al salir
                    onMouseMove={(e) => onHover(ep, e)} // Actualizar posición del tooltip al mover el ratón
                >
                    {/* Nombre del episodio */}
                    <h3>{ep.name}</h3>

                    {/* Código del episodio */}
                    <p>{ep.episode}</p>

                    {/* Fecha de emisión */}
                    <p>{ep.air_date}</p>

                    {/* Botón para seleccionar el episodio y ver sus personajes */}
                    <button onClick={() => onSelect(ep)}>Ver personajes</button>
                </article>
            ))}
        </div>
    )
}
