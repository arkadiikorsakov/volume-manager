import { createRouter, createWebHistory } from 'vue-router'
import { CreateVolumePage } from '@pages/create-volume'
import { TestPage } from '@pages/test'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'create-volume',
      component: CreateVolumePage,
    },
    {
      path: '/test',
      name: 'test',
      component: TestPage,
    },
  ],
})
