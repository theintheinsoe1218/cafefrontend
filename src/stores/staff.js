import { defineStore } from 'pinia'

export const useStaffStore = defineStore('staff', {
    state: () => ({
        staff: [
            { id: 1, name: 'Aung Kyaw', role: 'Manager', phone: '09-1234-5678', status: 'Active' },
            { id: 2, name: 'Moe Moe Thin', role: 'Cashier', phone: '09-2345-6789', status: 'Active' },
            { id: 3, name: 'Zin Mar Win', role: 'Barista', phone: '09-3456-7890', status: 'Active' },
            { id: 4, name: 'Kyaw Zin', role: 'Waiter', phone: '09-4567-8901', status: 'Inactive' },
        ],
        roles: ['Manager', 'Cashier', 'Barista', 'Waiter', 'Kitchen Staff']
    }),
    actions: {
        addStaff(member) {
            const id = this.staff.length > 0 ? Math.max(...this.staff.map(s => s.id)) + 1 : 1
            this.staff.push({ ...member, id })
        },
        updateStaff(member) {
            const index = this.staff.findIndex(s => s.id === member.id)
            if (index !== -1) {
                this.staff[index] = { ...member }
            }
        },
        deleteStaff(id) {
            this.staff = this.staff.filter(s => s.id !== id)
        }
    }
})
