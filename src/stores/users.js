import { defineStore } from 'pinia'

export const useUserStore = defineStore('users', {
    state: () => ({
        users: [
            { id: 1, name: 'Aung Kyaw', email: 'aung@cafe.com', role: 'Admin', status: 'Active' },
            { id: 2, name: 'Moe Moe Thin', email: 'moe@cafe.com', role: 'Cashier', status: 'Active' },
            { id: 3, name: 'Zin Mar Win', email: 'zin@cafe.com', role: 'Barista', status: 'Active' },
            { id: 4, name: 'Kyaw Zin', email: 'kyaw@cafe.com', role: 'Waiter', status: 'Inactive' },
        ],
        roles: ['Admin', 'Manager', 'Cashier', 'Barista', 'Waiter', 'Kitchen Staff']
    }),
    actions: {
        addUser(user) {
            const id = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1
            this.users.push({ ...user, id })
        },
        updateUser(user) {
            const index = this.users.findIndex(u => u.id === user.id)
            if (index !== -1) this.users[index] = { ...user }
        },
        deleteUser(id) {
            this.users = this.users.filter(u => u.id !== id)
        }
    }
})
