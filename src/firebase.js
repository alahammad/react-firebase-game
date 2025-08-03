import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDs7eiq3L2MP13IlxSEeI0X1ag77hakoNw",
  authDomain: "mobileapps-826e3.firebaseapp.com",
  databaseURL: "https://mobileapps-826e3-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mobileapps-826e3",
  storageBucket: "mobileapps-826e3.firebasestorage.app",
  messagingSenderId: "373627023872",
  appId: "1:373627023872:web:6365bfc402044f0a77dee5",
  measurementId: "G-VB8YBGM9XV"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };