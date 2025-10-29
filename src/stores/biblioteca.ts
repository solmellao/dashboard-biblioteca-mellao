import { defineStore } from 'pinia';
import type { Libro } from '../models/libro';

interface LibroState {
    isLoading: boolean,
    data: Libro[],
    error: string | null,
}

export const useBibliotecaStore = defineStore('biblioteca', {
    state: (): LibroState => ({
        isLoading: false,
        data: [],
        error: null
    }),

    actions: {
        // Agregar un libro nuevo
        agregarLibro(libro: Libro) {
            const existe = this.data.some((l) => l.titulo.toLowerCase() === libro.titulo.toLowerCase())
            if (existe) {
                this.error = `El libro "${libro.titulo}" ya existe`
                return
            }

            this.data.push(libro)
            this.error = null
            console.log(`✅ Libro agregado: ${libro.titulo}`)
        },

        // edito un libro ya agregado
        editarLibro(libroEditado: Libro) {
            const index = this.data.findIndex((l) => l.id === libroEditado.id) //con el data busco el index por id ycon findIndex obtengo la posicion
            if (index === -1) {
                this.error = `No se encontró el libro con ID ${libroEditado.id}`
                return
            }

            this.data[index] = libroEditado
            this.error = null
            console.log(`✏️ Libro editado: ${libroEditado.titulo}`)
        },

        // aqui cambio de prestado o disponible
        cambiarDisponibilidad(id: number) {
            const libro = this.data.find((l) => l.id === id) //con el find busco el libro por id
            if (!libro) {
                this.error = `No se encontró el libro con ID ${id}`
                return
            }

            libro.disponible = !libro.disponible
            this.error = null
            console.log(`📚 "${libro.titulo}" ahora está: ${libro.disponible ? 'Disponible' : 'Prestado'}`)
        }
    },

    getters: {
        librosPorTitulo: (state): Libro[] => {
            return [...state.data].sort((a, b) => a.titulo.localeCompare(b.titulo)) //con el state.data obtengo los libros y con el localeCompare los ordeno alfabeticamente
        },

        librosPorAutor: (state): Libro[] => {
            return [...state.data].sort((a, b) => a.autor.localeCompare(b.autor))
        },

        librosPorPaginas: (state): Libro[] => {
            return [...state.data].sort((a, b) => a.paginas - b.paginas)
        },

        totalLibros: (state): number => state.data.length, //con el length cuento la cantidad de libros en el array

        cantidadDisponibles: (state): number => {
            return state.data.filter((l) => l.disponible).length
        },

        cantidadPrestados: (state): number => {
            return state.data.filter((l) => !l.disponible).length
        }
    }
})