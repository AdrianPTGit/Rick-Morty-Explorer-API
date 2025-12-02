// ======================
// src/components/Tooltip.js
// ======================

// Importamos React
import React from "react";

// Importamos estilos globales
import "../App.css";

// Componente Tooltip que muestra información de un personaje o episodio al hacer hover
// Recibe props:
// - item: el elemento sobre el que se hace hover (personaje o episodio)
// - position: posición del ratón para colocar el tooltip
export default function Tooltip({ item, position }) {
    // Si no hay elemento, no renderizamos nada
    if (!item) return null;

    // Determinamos la imagen a mostrar
    const imageSrc = item.image // Si el item tiene imagen propia (personaje)
        ? item.image
        : item.characters // Si es un episodio (tiene lista de personajes)
            ? `https://rickandmortyapi.com/api/character/avatar/${item.id}.jpeg`
            : "https://via.placeholder.com/80"; // Imagen por defecto si no hay otra

    return (
        <div
            className="tooltip" // Clase CSS para el tooltip
            style={{
                left: position.x, // Posición horizontal del tooltip
                top: position.y,  // Posición vertical del tooltip
            }}
        >
            <div className="tooltip-content">
                {/* Imagen del personaje o episodio */}
                <img src={imageSrc} alt={item.name} className="tooltip-img" />

                <div>
                    {/* Nombre del elemento */}
                    <div className="tooltip-title">{item.name}</div>

                    {/* Mostramos información extra si existe */}
                    {item.status && <div className="tooltip-line">Status: {item.status}</div>}
                    {item.species && <div className="tooltip-line">Species: {item.species}</div>}
                    {item.episode && typeof item.episode === "string" && (
                        <div className="tooltip-line">Episode: {item.episode}</div>
                    )}
                </div>
            </div>
        </div>
    );
}
