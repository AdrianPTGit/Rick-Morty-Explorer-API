// ==========================
// src/components/CharacterList.js
// ==========================

// Importamos React
import React from 'react'

// Importamos estilos específicos del componente
import "./styles/CharacterList.css";

// Componente que muestra una lista de personajes en tarjetas
// Recibe props:
// - characters: array de personajes a mostrar
// - onSelect: función para manejar clic en "Ver episodios"
// - onHover: función para manejar hover sobre la tarjeta
export default function CharacterList({ characters, onSelect, onHover }) {
    return (
        <div className="grid">
            {/* Iteramos sobre la lista de personajes */}
            {characters.map(ch => (
                <article
                    key={ch.id} // Clave única para cada personaje
                    className="card" // Clase CSS para estilo de tarjeta
                    onMouseEnter={(e) => onHover(ch, e)} // Mostrar tooltip al entrar
                    onMouseLeave={() => onHover(null)} // Ocultar tooltip al salir
                    onMouseMove={(e) => onHover(ch, e)} // Actualizar posición del tooltip al mover el ratón
                >
                    {/* Imagen del personaje */}
                    <img src={ch.image} alt={ch.name} width="100" />

                    {/* Nombre del personaje */}
                    <h3>{ch.name}</h3>

                    {/* Botón para seleccionar el personaje y ver sus episodios */}
                    <button onClick={() => onSelect(ch)}>Ver episodios</button>
                </article>
            ))}
        </div>
    )
}