import { defineStore } from 'pinia'

export const usePosStore = defineStore('pos', {
    state: () => ({
        cart: [],
        products: [
            { id: 1, name: 'Espresso', price: 3.50, category: 'Coffee', image: 'https://images.unsplash.com/photo-1510707577719-eaef21342674?w=400' },
            { id: 2, name: 'Latte', price: 4.50, category: 'Coffee', image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=400' },
            { id: 3, name: 'Cappuccino', price: 4.25, category: 'Coffee', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400' },
            { id: 4, name: 'Iced Americano', price: 4.00, category: 'Coffee', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400' },
            { id: 5, name: 'Green Tea', price: 3.75, category: 'Tea', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400' },
            { id: 6, name: 'Matcha Latte', price: 5.25, category: 'Tea', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400' },
            { id: 7, name: 'Chocolate Croissant', price: 4.50, category: 'Snacks', image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400' },
            { id: 8, name: 'Blueberry Muffin', price: 3.95, category: 'Snacks', image: 'https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?w=400' },
            { id: 9, name: 'Cheesecake', price: 6.50, category: 'Dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400' },
        ],
        categories: ['Coffee', 'Tea', 'Snacks', 'Dessert'],
        activeCategory: 'Coffee',
        orderType: 'Takeaway',
        selectedTable: null,
        taxRate: 0.1, // 10%
    }),
    getters: {
        subtotal: (state) => state.cart.reduce((total, item) => total + (item.price * item.quantity), 0),
        tax: (getters) => getters.subtotal * 0.1,
        total: (getters) => getters.subtotal + getters.tax,
    },
    actions: {
        addToCart(product) {
            const existing = this.cart.find(item => item.id === product.id)
            if (existing) {
                existing.quantity++
            } else {
                this.cart.push({ ...product, quantity: 1 })
            }
        },
        updateQuantity(productId, delta) {
            const item = this.cart.find(i => i.id === productId)
            if (item) {
                item.quantity += delta
                if (item.quantity <= 0) {
                    this.removeFromCart(productId)
                }
            }
        },
        removeFromCart(productId) {
            this.cart = this.cart.filter(i => i.id !== productId)
        },
        clearCart() {
            this.cart = []
        },
        setOrderType(type) {
            this.orderType = type
        },
        setTable(tableId) {
            this.selectedTable = tableId
        },
        // Product CRUD
        addProduct(product) {
            const id = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1
            this.products.push({ ...product, id })
        },
        updateProduct(product) {
            const index = this.products.findIndex(p => p.id === product.id)
            if (index !== -1) {
                this.products[index] = { ...product }
            }
        },
        deleteProduct(id) {
            this.products = this.products.filter(p => p.id !== id)
        },
        // Category CRUD
        addCategory(name) {
            if (!this.categories.includes(name)) {
                this.categories.push(name)
            }
        },
        updateCategory(oldName, newName) {
            const index = this.categories.indexOf(oldName)
            if (index !== -1) {
                this.categories[index] = newName
                // Update products with this category
                this.products.forEach(p => {
                    if (p.category === oldName) p.category = newName
                })
            }
        },
        deleteCategory(name) {
            this.categories = this.categories.filter(c => c !== name)
            // Optional: Remove or reassign products in this category
            // this.products = this.products.filter(p => p.category !== name)
        }
    }
})
