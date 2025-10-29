import { createRouter, createWebHistory } from 'vue-router';
import DashboardPage from '../pages/DashboardPage.vue';
import LibrosList from '../components/LibroList.vue';
import LibrosForm from '../components/LibroForm.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      //mi ruta raiz
      path: '/',
      component: DashboardPage
    },
    {
      //ruta de los libros
      path: '/biblioteca',
      component: DashboardPage,
      children: [
        {
          path: '', 
          components: {
            formulario: LibrosForm,  
            lista: LibrosList        
          }
        }
      ]
    }
  ]
});

export default router;