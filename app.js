/*import { db } from "./firebase.js";

import { 
  collection,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

async function uploadMedicines() {

  try {

    // Load JSON dataset
    const response = await fetch("./data/medicines.json");

    const medicines = await response.json();

    console.log("Medicines Loaded:", medicines);

    // Loop through each medicine
    for (const medicine of medicines) {

      // Use medicine name as document ID
      const medicineRef = doc(db, "medicines", medicine.name);

      await setDoc(medicineRef, medicine);

      console.log("Added:", medicine.name);

    }

    alert("All medicines uploaded successfully!");

  } catch (error) {

    console.error("Error uploading medicines:", error);

  }

}

// Make function accessible in HTML button
window.uploadMedicines = uploadMedicines;

import { db } from "./firebase.js";

import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

async function uploadMedicines() {

  const response = await fetch("./data/medicines.json");
  const medicines = await response.json();

  for (const medicine of medicines) {

    await setDoc(
      doc(db, "medicines", medicine.name),
      medicine
    );

    console.log("Added:", medicine.name);

  }

  alert("Medicines uploaded successfully");

}

window.uploadMedicines = uploadMedicines;*/

import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// Add User
async function addUser() {

  try {

    const docRef = await addDoc(collection(db, "users"), {
      name: "Sakshi",
      email: "sakshi@gmail.com",
      city: "Solapur"
    });

    console.log("User Added:", docRef.id);

  } catch (error) {

    console.log("Error:", error);

  }

}


// Save Scan History
async function saveScanHistory() {

  try {

    await addDoc(collection(db, "scan_history"), {
      userId: "user_001",
      medicineName: "Combiflam",
      barcode: "8901030868513",
      scanTime: new Date()
    });

    console.log("Scan history saved");

  } catch (error) {

    console.log(error);

  }

}


// Add Reminder
async function addReminder() {

  try {

    await addDoc(collection(db, "reminders"), {
      userId: "user_001",
      medicineName: "Dolo650",
      reminderTime: "09:00 AM",
      frequency: "Daily"
    });

    console.log("Reminder added");

  } catch (error) {

    console.log(error);

  }

}


// Load medicines from Firebase
async function loadMedicines() {

  const querySnapshot = await getDocs(collection(db, "medicines"));

  const list = document.getElementById("medicineList");

  querySnapshot.forEach((doc) => {

    const data = doc.data();

    list.innerHTML += `
      <div>
        <h3>${doc.id}</h3>
        <p>Uses: ${data.uses}</p>
        <p>Side Effects: ${data.sideEffects}</p>
      </div>
    `;

  });

}


// Make functions accessible to HTML buttons
window.addUser = addUser;
window.saveScanHistory = saveScanHistory;
window.addReminder = addReminder;
window.loadMedicines = loadMedicines;