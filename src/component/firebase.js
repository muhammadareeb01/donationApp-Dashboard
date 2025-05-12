


import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage"
import { getFirestore } from "@firebase/firestore"

const firebaseConfig = {
    apiKey: "AIzaSyCOdTpdQOWtGIwogitWbpPoOXhU8KdRrmU",
    authDomain: "donationapp-9066c.firebaseapp.com",
    databaseURL: "https://donationapp-9066c-default-rtdb.firebaseio.com",
    projectId: "donationapp-9066c",
    storageBucket: "donationapp-9066c.appspot.com",
    messagingSenderId: "593657592722",
    appId: "1:593657592722:web:929bd0e9551a0534f71f4b",
    measurementId: "G-W0DHNLN2KX"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const storage = getStorage(app)
export const db = getFirestore(app)