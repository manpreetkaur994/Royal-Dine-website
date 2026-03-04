const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory database for bookings
const bookings = [
    {
        id: 1,
        name: "John Smith",
        email: "john@example.com",
        phone: "+1 234 567 8900",
        date: "2025-02-14",
        time: "19:00",
        guests: 4,
        area: "candle-dining",
        specialRequests: "Anniversary celebration"
    }
];

// Get all bookings
app.get('/api/bookings', (req, res) => {
    res.json(bookings);
});

// Create new booking
app.post('/api/bookings', (req, res) => {
    const newBooking = {
        id: bookings.length + 1,
        ...req.body,
        createdAt: new Date().toISOString()
    };
    bookings.push(newBooking);
    res.status(201).json({
        success: true,
        message: 'Booking confirmed successfully!',
        booking: newBooking
    });
});

// Cancel booking
app.delete('/api/bookings/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = bookings.findIndex(b => b.id === id);
    if (index > -1) {
        bookings.splice(index, 1);
        res.json({ success: true, message: 'Booking cancelled successfully!' });
    } else {
        res.status(404).json({ success: false, message: 'Booking not found!' });
    }
});

// Get menu items
app.get('/api/menu', (req, res) => {
    const menu = {
        starters: [
            { id: 1, name: "Truffle Arancini", price: 18, description: "Crispy risotto balls with black truffle and parmesan", image: "🍚" },
            { id: 2, name: "Wagyu Beef Carpaccio", price: 28, description: "Thinly sliced wagyu with arugula and truffle oil", image: "🥩" },
            { id: 3, name: "Lobster Bisque", price: 22, description: "Creamy lobster soup with cognac and chives", image: "🦞" },
            { id: 4, name: "Tuna Tartare", price: 24, description: "Fresh tuna with avocado, sesame, and ponzu", image: "🐟" }
        ],
        mains: [
            { id: 5, name: "Filet Mignon", price: 65, description: "8oz prime beef tenderloin with red wine reduction", image: "🥩" },
            { id: 6, name: "Pan-Seared Salmon", price: 42, description: "Atlantic salmon with lemon butter and asparagus", image: "🐟" },
            { id: 7, name: "Lobster Thermidor", price: 75, description: "Whole lobster with cognac cream sauce", image: "🦞" },
            { id: 8, name: "Duck Confit", price: 48, description: "Slow-cooked duck leg with cherry gastrique", image: "🦆" }
        ],
        desserts: [
            { id: 9, name: "Chocolate Soufflé", price: 16, description: "Warm dark chocolate soufflé with vanilla ice cream", image: "🍫" },
            { id: 10, name: "Crème Brûlée", price: 14, description: "Classic vanilla custard with caramelized sugar", image: "🍮" },
            { id: 11, name: "Tiramisu", price: 15, description: "Italian classic with espresso and mascarpone", image: "☕" },
            { id: 12, name: "Champagne Jelly", price: 18, description: "Sparkling wine jelly with fresh berries", image: "🍾" }
        ],
        drinks: [
            { id: 13, name: "Royal Champagne", price: 250, description: "Dom Pérignon Vintage 2012", image: "🍾" },
            { id: 14, name: "Single Malt Whisky", price: 45, description: "Macallan 18 Year Single Malt", image: "🥃" },
            { id: 15, name: "Signature Cocktail", price: 22, description: "Our signature 'Midnight Elegance' cocktail", image: "🍸" },
            { id: 16, name: "Wine Pairing", price: 120, description: "Premium 5-course wine pairing", image: "🍷" }
        ]
    };
    res.json(menu);
});

// Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🍽️ The Royal Élysium Server running on http://localhost:${PORT}`);
});
