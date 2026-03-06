import { defineStore } from 'pinia'

export const useOrderStore = defineStore('orders', {
    state: () => ({
        kitchenOrders: [
            { id: 101, table: '5', items: ['Latte x1', 'Cheesecake x1'], time: '2 mins ago', status: 'Pending' },
            { id: 102, table: '2', items: ['Cappuccino x2', 'Croissant x1'], time: '5 mins ago', status: 'Preparing' },
            { id: 103, table: '8', items: ['Espresso x1'], time: '8 mins ago', status: 'Ready' },
        ],
        history: [
            { id: '1001', date: '2024-03-05 14:30', table: '3', type: 'Dine In', total: 45.50, status: 'Completed', items: ['Cappuccino x2', 'Chocolate Cake x1'] },
            { id: '1002', date: '2024-03-05 15:15', table: '-', type: 'Takeaway', total: 12.00, status: 'Completed', items: ['Iced Latte x1', 'Cookie x1'] },
            { id: '1003', date: '2024-03-05 16:00', table: '5', type: 'Dine In', total: 28.50, status: 'Completed', items: ['Americano x1', 'Sandwich x2'] },
            { id: '1004', date: '2024-03-05 16:45', table: '2', type: 'Dine In', total: 15.00, status: 'Refunded', items: ['Green Tea x2'] },
            { id: '1005', date: '2024-03-06 09:10', table: '-', type: 'Takeaway', total: 8.50, status: 'Completed', items: ['Hot Chocolate x1'] },
            { id: '1006', date: '2024-03-06 10:30', table: '7', type: 'Dine In', total: 55.00, status: 'Completed', items: ['Latte x3', 'Breakfast Platter x1'] }
        ]
    }),
    actions: {
        updateStatus(id, newStatus) {
            const order = this.kitchenOrders.find(o => o.id === id)
            if (order) order.status = newStatus
        }
    }
})
