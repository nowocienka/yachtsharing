import { createWebHistory, createRouter } from 'vue-router'

import Login from './components/Login.vue'
import Home from  './components/Home.vue'
import Register from './components/Register.vue';
import Earnings from './components/Earnings.vue'
import BoatPage from './components/BoatPage.vue';
import BoatList from './components/BoatList.vue';

const routes = [
{ path: '/login',
    name: "login",
    component: Login
 },
 {path: '/',
    name: "home",
    component: Home
 },
 {path: '/register',
    name: "register",
    component: Register
 },
 {
    path:'/earnings',
    name: "earnings",
    component: Earnings
 },
 {
   path:'/boat',
   name:"boatPage",
   component: BoatPage
 },
 {
   path:'/boatlist',
   name: "boatlist",
   component: BoatList
 }
]


const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;