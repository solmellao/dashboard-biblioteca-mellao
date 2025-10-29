<script setup lang="ts">
import { computed } from 'vue';
import { useBibliotecaStore } from '../stores/biblioteca';

const store = useBibliotecaStore();

//aqui es para las estadisticas de la biblioteca
const totalLibros = computed(() => store.totalLibros);
const disponibles = computed(() => store.cantidadDisponibles);
const prestados = computed(() => store.cantidadPrestados);
</script>

<template>
  <div class="min-h-screen bg-zinc-900">
    
    <!-- HEADER -->
    <header class="bg-zinc-800 border-b border-zinc-700 text-white p-6">
      <h1 class="text-3xl font-bold">📚 Biblioteca</h1>
      
      <!-- Estadisticas -->
      <div class="mt-4 flex gap-6 text-sm">
        <div>
          <span class="text-zinc-400">Total:</span> 
          <span class="text-emerald-400 font-bold">{{ totalLibros }}</span>
        </div>
        <div>
          <span class="text-zinc-400">Disponibles:</span> 
          <span class="text-green-400 font-bold">{{ disponibles }}</span>
        </div>
        <div>
          <span class="text-zinc-400">Prestados:</span> 
          <span class="text-red-400 font-bold">{{ prestados }}</span>
        </div>
      </div>
    </header>

    <!-- NAV-->
    <nav class="bg-zinc-800 border-b border-zinc-700 p-4">
      <div class="flex gap-4">
        <router-link 
          to="/" 
          class="px-4 py-2 bg-zinc-700 text-zinc-200 rounded hover:bg-zinc-600"
        >
          Inicio
        </router-link>
        <router-link 
          to="/biblioteca" 
          class="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-500"
        >
          Libros
        </router-link>
      </div>
    </nav>

    <!-- aqui en el main agregue el contenido para las 2 columnas en la opcion de libros -->

    <main class="p-6">
      <!-- Este DIV tiene 2 columnas lado a lado -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Columna de la izquierda: aparece el formulario -->
        <router-view name="formulario" />
        
        <!-- columna de la derecha: esta la lista -->
        <router-view name="lista" />
        
      </div>
    </main>
    
  </div>
</template>