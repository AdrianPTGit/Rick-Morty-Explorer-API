// ==========================
// src/hooks/useFetch.js
// ==========================

// Importamos hooks de React
import { useRef, useCallback } from 'react'

// Importamos función para hacer fetch de datos en JSON
import { fetchJson } from '../api/fetch'

// Hook personalizado para hacer peticiones fetch con caché
export default function useFetch() {
    // Creamos un objeto Map para cachear resultados de URLs
    const cache = useRef(new Map())

    // Función request que realiza la petición y guarda resultados en cache
    // useCallback evita que la función se redefina en cada render
    const request = useCallback(async (url) => {
        // Si la URL ya está en cache, devolvemos el resultado almacenado
        if (cache.current.has(url)) return cache.current.get(url)

        // Si no está en cache, hacemos la petición
        const data = await fetchJson(url)

        // Guardamos el resultado en cache
        cache.current.set(url, data)

        // Devolvemos los datos
        return data
    }, [])

    // Retornamos la función request para usar en los componentes
    return { request }
}
