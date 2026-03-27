import { createRouter, createWebHistory } from 'vue-router';
import Login from './pages/Login.vue';
import Categories from './pages/Categories.vue';
import Dashboard from './pages/Dashboard.vue';
import Notes from './pages/Notes.vue';
import NoteEdit from './pages/NoteEdit.vue';
import Search from './pages/Search.vue';
import Favorites from './pages/Favorites.vue'; 
import Register from './pages/Register.vue';


const routes = [
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/dashboard', component: Dashboard },
  { path: '/notes', component: Notes },
  { path: '/notes/edit/:id', component: NoteEdit },
  { path: '/categories', component: Categories },
  { path: '/profileDetail', component: () => import('./pages/profileDetail.vue') },
  { path: '/search', component: Search },
  { path: '/favorites', component: Favorites },
  { path: '/', redirect: '/dashboard' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
