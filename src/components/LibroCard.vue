<script setup lang="ts">
import { computed } from 'vue';
import { useBibliotecaStore } from '../stores/biblioteca';
import type { Libro } from '../models/libro';

const props = defineProps<{
  libro: Libro;
}>();

const store = useBibliotecaStore();

// aqui use el computed para cambiar el color dependiendo si esta disponible o no
const colorBorde = computed(() => {
  return props.libro.disponible ? 'border-green-500' : 'border-red-500';
});

// aqui use el computed para el texto del botón
const textoBoton = computed(() => {
  return props.libro.disponible ? 'Prestar' : 'Devolver';
});

// aqui para cambiar el estado del libro, el boton lo llama
function toggleDisponibilidad() {
  store.cambiarDisponibilidad(props.libro.id);
}
</script>

<template>
  <!-- V-BIND para aplicar el color dinámicamente -->
  <div 
    :class="colorBorde"
    class="bg-white border-l-4 rounded p-4 shadow"
  >
    <h3 class="font-bold text-lg">{{ libro.titulo }}</h3>
    <p class="text-gray-600">{{ libro.autor }}</p>
    <p class="text-sm text-gray-500">{{ libro.paginas }} páginas</p>
    
    
    <span 
      :class="libro.disponible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
      class="inline-block px-2 py-1 rounded text-xs font-bold mt-2"
    >
      {{ libro.disponible ? 'Disponible' : 'Prestado' }}
    </span>

    <!-- Botón para cambiar estado -->
    <button
      @click="toggleDisponibilidad"
      class="w-full mt-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
    >
      {{ textoBoton }}
    </button>
  </div>
</template>