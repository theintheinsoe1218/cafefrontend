import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        redirect: '/pos'
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('../pages/Login.vue')
    },
    {
        path: '/pos',
        name: 'PosScreen',
        component: () => import('../pages/PosScreen.vue')
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('../pages/Dashboard.vue')
    },
    {
        path: '/tables',
        name: 'TableManagement',
        component: () => import('../pages/TableManagement.vue')
    },
    {
        path: '/order',
        name: 'QrOrder',
        component: () => import('../pages/QrOrder.vue')
    },
    {
        path: '/kitchen',
        name: 'KitchenDisplay',
        component: () => import('../pages/KitchenDisplay.vue')
    },
    {
        path: '/history',
        name: 'OrderHistory',
        component: () => import('../pages/OrderHistory.vue')
    },
    {
        path: '/reports',
        name: 'Reports',
        component: () => import('../pages/Reports.vue')
    },
    {
        path: '/settings',
        name: 'Settings',
        component: () => import('../pages/Settings.vue')
    },
    {
        path: '/settings/categories',
        name: 'CategoryManagement',
        component: () => import('../pages/Category.vue')
    },
    {
        path: '/settings/products',
        name: 'ProductManagement',
        component: () => import('../pages/Product.vue')
    },
    {
        path: '/settings/tables',
        name: 'TableSettings',
        component: () => import('../pages/TableSettings.vue')
    },
    {
        path: '/settings/staff',
        name: 'StaffManagement',
        component: () => import('../pages/StaffSettings.vue')
    },
    {
        path: '/settings/users',
        name: 'UserAccounts',
        component: () => import('../pages/UserAccount.vue')
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
