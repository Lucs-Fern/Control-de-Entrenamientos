// importa vue
import { createApp } from "vue";

// importamos el componente principal
import App from './App.vue';

// importamos pinia para estado global
import { createPinia } from "pinia";

// importamos el router
import router from "./router";

// creamos la app de vue
const app = createApp(App);

// creamos instancia de pinia
const pinia = createPinia();

// activamos pinia en toda la aplicacion
app.use(pinia);

// activamos el router para navegar entre paginas
app.use(router);

// montamos la app en el div con id app
app.mount('#app');
