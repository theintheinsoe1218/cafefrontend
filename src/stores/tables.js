import { defineStore } from 'pinia'

export const useTableStore = defineStore('tables', {
    state: () => ({
        tables: [
            { id: 1, name: 'Table 1', capacity: 2, status: 'Available', orders: [] },
            { id: 2, name: 'Table 2', capacity: 4, status: 'Occupied', orders: [{ item: 'Latte', quantity: 2 }] },
            { id: 3, name: 'Table 3', capacity: 4, status: 'Available', orders: [] },
            { id: 4, name: 'Table 4', capacity: 6, status: 'Reserved', orders: [] },
            { id: 5, name: 'Table 5', capacity: 2, status: 'Occupied', orders: [{ item: 'Espresso', quantity: 1 }] },
            { id: 6, name: 'Table 6', capacity: 8, status: 'Available', orders: [] },
            { id: 7, name: 'Table 7', capacity: 4, status: 'Available', orders: [] },
            { id: 8, name: 'Table 8', capacity: 6, status: 'Occupied', orders: [{ item: 'Cappuccino', quantity: 1 }, { item: 'Cheesecake', quantity: 1 }] },
        ]
    }),
    actions: {
        updateTableStatus(id, status) {
            const table = this.tables.find(t => t.id === id)
            if (table) table.status = status
        },
        addTable(table) {
            const id = this.tables.length > 0 ? Math.max(...this.tables.map(t => t.id)) + 1 : 1
            this.tables.push({ ...table, id, orders: [] })
        },
        updateTable(updated) {
            const index = this.tables.findIndex(t => t.id === updated.id)
            if (index !== -1) {
                this.tables[index] = { ...this.tables[index], ...updated }
            }
        },
        deleteTable(id) {
            this.tables = this.tables.filter(t => t.id !== id)
        }
    }
})
