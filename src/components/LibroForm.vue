<script setup lang="ts">
import { ref } from 'vue'
import { useBibliotecaStore } from '../stores/biblioteca'
import type { Libro } from '../models/libro'

const store = useBibliotecaStore()

const form = ref<Libro>({ //aqui llamo al modelo
    id: 0,
    titulo: '',
    autor: '',
    paginas: 0,
    disponible: true
})

const successMessage = ref('') 

const resetForm = () => {
    form.value = {
        id: 0,
        titulo: '',
        autor: '',
        paginas: 0,
        disponible: true
    }
}

const handleSubmit = () => {
    const nuevoId = store.data.length > 0  //esto es para generar un id automatico
        ? Math.max(...store.data.map(l => l.id)) + 1  // Obtener el ID máximo y sumarle 1 con la funcion map
        : 1 // si no hay libros, comienza con ID 1
    
    // Agregar el libro con el ID generado
    store.agregarLibro({ 
        ...form.value,
        id: nuevoId 
    })
    
    // Si no un hay error, esta exitoso
    if (!store.error) {
        successMessage.value = '✅ Libro agregado correctamente'
        resetForm()
        setTimeout(() => (successMessage.value = ''), 3000)
    }
}
</script>

<template>
    <section class="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-lg text-zinc-200">
        <h2 class="text-2xl font-semibold mb-6 border-b border-zinc-700 pb-3">
            Ingresar nuevo libro
        </h2>

        <form @submit.prevent="handleSubmit" class="space-y-5">
            <!-- Título -->
            <div class="flex flex-col">
                <label class="text-zinc-400 text-lg mb-1" for="titulo">Título</label>
                <input 
                    v-model="form.titulo" 
                    id="titulo" 
                    type="text"
                    placeholder="Ej: Cien años de soledad"
                    class="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required 
                />
            </div>

            <!-- Autor -->
            <div class="flex flex-col">
                <label class="text-zinc-400 text-lg mb-1" for="autor">Autor</label>
                <input 
                    v-model="form.autor" 
                    id="autor" 
                    type="text"
                    placeholder="Ej: Gabriel García Márquez"
                    class="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required 
                />
            </div>

            <!-- Páginas -->
            <div class="flex flex-col">
                <label class="text-zinc-400 text-lg mb-1" for="paginas">Número de páginas</label>
                <input 
                    v-model.number="form.paginas" 
                    id="paginas" 
                    type="number" 
                    min="1"
                    placeholder="Ej: 471"
                    class="bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    required 
                />
            </div>

            <!-- Disponible -->
            <div class="flex items-center space-x-3">
                <input 
                    v-model="form.disponible" 
                    id="disponible" 
                    type="checkbox"
                    class="w-5 h-5 text-emerald-600 bg-zinc-800 border-zinc-700 rounded focus:ring-2 focus:ring-emerald-500"
                />
                <label class="text-zinc-400 text-lg" for="disponible">
                    Está disponible para prestar
                </label>
            </div>

            <button 
                type="submit"
                class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-lg transition-all"
            >
                Agregar Libro
            </button>

            <p v-if="successMessage" class="text-emerald-400 text-center mt-4">
                {{ successMessage }}
            </p>

            <p v-if="store.error" class="text-red-400 text-center mt-2">
                {{ store.error }}
            </p>
        </form>
    </section>
</template>
