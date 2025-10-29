<script setup lang="ts">
import { computed, ref } from 'vue'
import { useBibliotecaStore } from '../stores/biblioteca'
import type { Libro } from '../models/libro'

const store = useBibliotecaStore()

const ordenSeleccionado = ref('todos') //aqui guardo la opcion seleccionada

// esto es para la busqueda por titulo
const busqueda = ref('')

// esto es para modificar la info de un libro agregado
const libroEditando = ref<Libro | null>(null)
const modoEdicion = ref(false)

// aqui use el computed para ordenar los libros
const librosOrdenados = computed(() => {
    let libros = store.data

   //aqui hago las condiciones para ordenar los libros
    if (ordenSeleccionado.value === 'titulo') {
        libros = store.librosPorTitulo
    } else if (ordenSeleccionado.value === 'autor') {
        libros = store.librosPorAutor
    } else if (ordenSeleccionado.value === 'paginas') {
        libros = store.librosPorPaginas
    }

    // aqui aplico el filtro de busqueda por titulo
    if (busqueda.value.trim() !== '') { //el trim es para eliminar espacios
        libros = libros.filter((l) =>  // filtro por titulo
            l.titulo.toLowerCase().includes(busqueda.value.toLowerCase()) // convierto a minusculas para evitar errores de mayusculas con el includes mientras que con toLowerCase hago que busque sin importar mayusculas o minusculas
        )
    }

    return libros
})

const isLoading = computed(() => store.isLoading)
const totalLibros = computed(() => store.totalLibros)

// funcion para iniciar la edicion de un libro
function iniciarEdicion(libro: Libro) {
    libroEditando.value = { ...libro }
    modoEdicion.value = true
}

// funcion para guardar cambios
function guardarEdicion() {
    if (libroEditando.value) {
        store.editarLibro(libroEditando.value)
        modoEdicion.value = false
        libroEditando.value = null
    }
}

// funcion para cancelar la edicion
function cancelarEdicion() {
    modoEdicion.value = false
    libroEditando.value = null
}
</script>

<template>
    <section class="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-lg text-zinc-200">
        <header class="mb-6 border-b border-zinc-700 pb-3 flex justify-between items-center">
            <h2 class="text-2xl font-semibold tracking-wide">Lista de Libros</h2>
            <span class="text-sm text-zinc-500">
                Total: {{ totalLibros }}
            </span>
        </header>

        <!-- Busca por título -->
        <div class="mb-4">
            <label class="text-zinc-400 text-sm mb-2 block">Buscar por título:</label>
            <input 
                v-model="busqueda"
                type="text"
                placeholder="Escribe el título del libro..."
                class="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
        </div>

        <!-- SELECT para ordenar -->
        <div class="mb-6 flex items-center gap-3">
            <label class="text-zinc-400 font-medium">Ordenar por:</label>
            <select 
                v-model="ordenSeleccionado"
                class="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
                <option value="todos">Sin ordenar</option>
                <option value="titulo">Título (A-Z)</option>
                <option value="autor">Autor (A-Z)</option>
                <option value="paginas">Páginas (menor a mayor)</option>
            </select>
        </div>

        <!-- Estado de carga -->
        <div v-if="isLoading" class="text-center py-6 text-zinc-400">
            Cargando libros...
        </div>

        <!-- Sin libros -->
        <div v-else-if="librosOrdenados.length === 0" class="text-center py-6 text-zinc-500 italic">
            {{ busqueda ? 'No se encontraron libros con ese título' : 'No hay libros registrados aún' }}
        </div>

        <!-- Lista de libros -->
        <ul v-else class="space-y-4">
            <li v-for="libro in librosOrdenados" :key="libro.id"
                class="bg-zinc-800 border border-zinc-700 rounded-xl p-4 hover:bg-zinc-700 transition-colors">
                
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <p class="text-lg font-medium">{{ libro.titulo }}</p>
                        <p class="text-sm text-zinc-400">Autor: {{ libro.autor }}</p>
                        <p class="text-xs text-zinc-500 mt-1">{{ libro.paginas }} páginas</p>
                    </div>

                    <div class="text-right space-y-2">
                        <p class="text-lg font-semibold px-3 py-1 rounded-lg"
                            :class="libro.disponible ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'">
                            {{ libro.disponible ? 'Disponible' : 'Prestado' }}
                        </p>
                        
                        <div class="flex gap-2">
                            <!-- Botón cambiar disponibilidad -->
                            <button 
                                @click="store.cambiarDisponibilidad(libro.id)"
                                class="text-xs px-3 py-1 rounded bg-zinc-700 hover:bg-zinc-600 transition-colors"
                            >
                                {{ libro.disponible ? 'Prestar' : 'Devolver' }}
                            </button>

                            <!-- NUEVO: Botón editar -->
                            <button 
                                @click="iniciarEdicion(libro)"
                                class="text-xs px-3 py-1 rounded bg-blue-700 hover:bg-blue-600 transition-colors"
                            >
                                ✏️ Editar
                            </button>
                        </div>
                    </div>
                </div>
            </li>
        </ul>

        <!--Modal de edición -->
        <div v-if="modoEdicion && libroEditando" 
             class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-zinc-800 border border-zinc-700 rounded-2xl p-6 w-full max-w-md">
                <h3 class="text-xl font-bold mb-4 text-zinc-200">Editar Libro</h3>
                
                <div class="space-y-4">
                    <!-- Título -->
                    <div>
                        <label class="text-zinc-400 text-sm mb-1 block">Título:</label>
                        <input 
                            v-model="libroEditando.titulo"
                            type="text"
                            class="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>

                    <!-- Autor -->
                    <div>
                        <label class="text-zinc-400 text-sm mb-1 block">Autor:</label>
                        <input 
                            v-model="libroEditando.autor"
                            type="text"
                            class="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>

                    <!-- Páginas -->
                    <div>
                        <label class="text-zinc-400 text-sm mb-1 block">Páginas:</label>
                        <input 
                            v-model.number="libroEditando.paginas"
                            type="number"
                            class="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>

                    <!-- Disponible -->
                    <div class="flex items-center gap-3">
                        <input 
                            v-model="libroEditando.disponible"
                            type="checkbox"
                            class="w-5 h-5 text-emerald-600 bg-zinc-900 border-zinc-700 rounded"
                        />
                        <label class="text-zinc-400">Disponible para prestar</label>
                    </div>
                </div>

                <!-- Botones -->
                <div class="flex gap-3 mt-6">
                    <button 
                        @click="guardarEdicion"
                        class="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 rounded-lg transition-all"
                    >
                        Guardar
                    </button>
                    <button 
                        @click="cancelarEdicion"
                        class="flex-1 bg-zinc-700 hover:bg-zinc-600 text-white font-semibold py-2 rounded-lg transition-all"
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    </section>
</template>
