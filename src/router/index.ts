import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import AboutView from '@/src/views/AboutView.vue'
import ForgotPasswordView from '@/src/views/auth/ForgotPasswordView.vue'
import LoginView from '@/src/views/auth/LoginView.vue'
import RegisterView from '@/src/views/auth/RegisterView.vue'
import ResetPasswordView from '@/src/views/auth/ResetPasswordView.vue'
import ContactsView from '@/src/views/ContactsView.vue'
import CreateSiteView from '@/src/views/CreateSiteView.vue'
import HomeView from '@/src/views/HomeView.vue'
import SiteDetailView from '@/src/views/SiteDetailView.vue'
import UsersView from '@/src/views/UsersView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: ContactsView,
  },
  {
    path: '/users',
    name: 'users',
    component: UsersView,
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView,
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/forgot-password',
    name: 'forgot-password',
    component: ForgotPasswordView,
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: ResetPasswordView,
    meta: {
      layout: 'auth',
    },
  },
  {
    path: '/sites/create',
    name: 'site-create',
    component: CreateSiteView,
  },
  {
    path: '/sites/:slug',
    name: 'site-detail',
    component: SiteDetailView,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
