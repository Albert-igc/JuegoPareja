// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc, onSnapshot, updateDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// AQUI PEGAS TU CONFIGURACIÓN DE FIREBASE (La que te dio la web)
const firebaseConfig = {
 apiKey: "AIzaSyBCaMf5otg9nfMRcWO7GN5wTeqEWPe1CgI",
  authDomain: "cartas-animadas.firebaseapp.com",
  databaseURL: "https://cartas-animadas-default-rtdb.firebaseio.com",
  projectId: "cartas-animadas",
  storageBucket: "cartas-animadas.firebasestorage.app",
  messagingSenderId: "413166712690",
  appId: "1:413166712690:web:db011f30ec1eebf2770feb"
}
// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exportar funciones para usarlas en otros archivos
export { db, doc, setDoc, getDoc, onSnapshot, updateDoc };