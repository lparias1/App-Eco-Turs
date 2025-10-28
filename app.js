// app.js - El cerebro de la aplicación: Mock API y estado global

// --- 1. ESTADO GLOBAL DE LA APLICACIÓN ---
const AppState = {
    user: JSON.parse(localStorage.getItem('user')) || null,
    tours: [],
    bookings: [],
    reviews: [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || []
};

// --- 2. MOCK API (SIMULACIÓN DE UN SERVIDOR) ---
const API = {
    // Simula un retardo de red
    delay: (ms = 500) => new Promise(res => setTimeout(res, ms)),

    // --- Tours ---
    getTours: async () => {
        await API.delay();
        // En una app real, esto sería fetch('/api/tours')
        return AppState.tours;
    },

    getTourById: async (id) => {
        await API.delay();
        return AppState.tours.find(t => t.id === parseInt(id));
    },

    // --- Usuarios ---
    login: async (name, email) => {
        await API.delay();
        const user = { name, email, id: Date.now() };
        AppState.user = user;
        localStorage.setItem('user', JSON.stringify(user));
        return user;
    },

    logout: async () => {
        await API.delay();
        AppState.user = null;
        localStorage.removeItem('user');
    },

    // --- Reservas ---
    createBooking: async (bookingData) => {
        await API.delay();
        const booking = { ...bookingData, id: 'BK' + Date.now() };
        AppState.bookings.push(booking);
        localStorage.setItem('bookings', JSON.stringify(AppState.bookings));
        return booking;
    },

    getBookingsByUser: async () => {
        await API.delay();
        // En una app real, el backend filtraría por el ID del usuario logueado
        return AppState.bookings;
    },

    // --- Reseñas ---
    createReview: async (reviewData) => {
        await API.delay();
        const review = { ...reviewData, id: 'RV' + Date.now() };
        AppState.reviews.push(review);
        localStorage.setItem('reviews', JSON.stringify(AppState.reviews));
        return review;
    },

    getReviewsByTourId: async (tourId) => {
        await API.delay();
        return AppState.reviews.filter(r => r.tourId === parseInt(tourId));
    }
};

// --- 3. DATOS INICIALES ---
const initialData = {
    tours: [
        { id: 1, name: "Trekking al Pico Colón en la Sierra Nevada", ecosystem: "Páramo y Montaña", location: "Santa Marta, Magdalena", duration: "5 días", price: 2500000, difficulty: "Alta", image: "https://www.serneholtestate.com/wp-content/uploads/2025/07/Sierra-Nevada.jpg", description: "Una aventura inolvidable a la cumbre más alta de la costa caribe.", guide: "Comunidad Wiwa", itinerary: "Día 1: Traslado y aclimatación. Día 2-4: Trekking. Día 5: Descenso.", includes: ["Guía certificado", "Alimentación", "Equipo de campamento"], notIncludes: ["Transporte hasta Santa Marta", "Artículos personales"] },
        { id: 2, name: "Avistamiento de Delfines en Capurganá", ecosystem: "Costa Caribe y Mar", location: "Capurganá, Chocó", duration: "1 día", price: 180000, difficulty: "Baja", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Navega por las aguas cristalinas del Chocó y observa la increíble fauna marina.", guide: "Guías Locales de Capurganá", itinerary: "Salida a las 9:00 AM. Recorrido por 3 horas. Regreso a mediodía.", includes: ["Guía especialista", "Snacks y bebidas", "Equipo de snorkel"], notIncludes: ["Transporte en Capurganá", "Almuerzo"] },
        { id: 3, name: "Inmersión en la Cultura Embera Chamí", ecosystem: "Selva Tropical", location: "Jardín, Antioquia", duration: "2 días", price: 650000, difficulty: "Media", image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Convive con la comunidad Embera Chamí y aprende sobre sus tradiciones.", guide: "Jaime Pio, Líder Embera", itinerary: "Día 1: Traslado y bienvenida. Día 2: Caminata etnobotánica y regreso.", includes: ["Alojamiento en maloca", "Alimentación tradicional"], notIncludes: ["Transporte hasta Jardín"] },
        { id: 4, name: "Ruta del Café en el Eje Cafetero", ecosystem: "Valle de Ríos", location: "Salento, Quindío", duration: "3 días", price: 950000, difficulty: "Baja", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Recorre fincas cafeteras y aprende el proceso del grano.", guide: "Familia Gutiérrez", itinerary: "Día 1: Tour en finca. Día 2: Valle de Cocora. Día 3: Visita a Salento.", includes: ["Hospedaje", "Guías expertos", "Entradas a parques"], notIncludes: ["Pasajes aéreos", "Algunas comidas"] },
        { id: 5, name: "Noche de Bioluminiscencia en el Río Vieja", ecosystem: "Valle de Ríos", location: "Bahía Solano, Chocó", duration: "3 horas", price: 90000, difficulty: "Baja", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Un mágico paseo nocturno en kayak para presenciar el fenómeno natural.", guide: "Operadores de Bahía Solano", itinerary: "Salida a las 6:00 PM. Regreso a las 9:00 PM.", includes: ["Kayak y equipo de seguridad", "Guía local"], notIncludes: ["Transporte al punto de encuentro"] },
        { id: 6, name: "Expedición al Desierto de la Tatacoa", ecosystem: "Desierto Tropical", location: "Villavieja, Huila", duration: "2 días", price: 780000, difficulty: "Media", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80", description: "Explora los laberintos del desierto y observa el cielo estrellado.", guide: "Guías del Desierto", itinerary: "Día 1: Llegada y tour por el Cuzco. Día 2: Observatorio astronómico.", includes: ["Alojamiento", "Transporte en el desierto", "Guía"], notIncludes: ["Transporte hasta Villavieja", "Comidas"] }
    ]
};

// --- 4. INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    // Cargar datos iniciales solo si no existen en el "estado"
    if (AppState.tours.length === 0) {
        AppState.tours = initialData.tours;
    }
    if (AppState.bookings.length === 0) {
        AppState.bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    }
    if (AppState.reviews.length === 0) {
        AppState.reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
    }
    
    // Actualizar la UI según el estado del usuario
    updateAuthUI();
});

// --- 5. FUNCIONES GLOBALES DE UI ---
function updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userInfo = document.getElementById('user-info');

    if (AppState.user) {
        if (authButtons) authButtons.classList.add('hidden');
        if (userInfo) {
            userInfo.classList.remove('hidden');
            userInfo.querySelector('span').textContent = `Hola, ${AppState.user.name}`;
        }
    } else {
        if (authButtons) authButtons.classList.remove('hidden');
        if (userInfo) userInfo.classList.add('hidden');
    }
}

async function handleLogout() {
    await API.logout();
    updateAuthUI();
    window.location.href = 'index.html'; // Redirigir al inicio
}

// Función para formatear precio
const formatPrice = (price) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(price);