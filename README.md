# MediScan_FireBase

# MediScan 💊

## Project Overview

MediScan is a web-based application that allows users to scan a medicine barcode and instantly get detailed information about the medicine such as its uses, side effects, and manufacturer. The system also helps users locate nearby pharmacies where the medicine may be available.

This project is developed as a **Final Year Diploma Project**.

---

## Features

* Barcode scanning for medicines
* Display medicine information (uses, side effects, manufacturer)
* Receipt scanning for medicine detection
* Nearby pharmacy locator
* Medicine reminder system
* Scan history tracking

---

## Technologies Used

* HTML
* JavaScript
* Firebase Firestore Database
* GitHub for collaboration
* Barcode scanning library

---

## Database Structure (Firebase)

Collections used in the project:

* **medicines** – Stores medicine details
* **pharmacies** – Stores pharmacy location information
* **users** – Stores registered users
* **scan_history** – Stores scanned medicine history
* **reminders** – Stores medicine reminder information

---

## Project Folder Structure

```
mediscan
│
├── public
│   └── index.html
│
├── src
│   ├── firebase
│   │   └── firebaseConfig.js
│   │
│   ├── components
│   │   ├── BarcodeScanner.js
│   │   ├── MedicineInfo.js
│   │   ├── ReceiptScanner.js
│   │   └── MapLocator.js
│   │
│   ├── pages
│   │   ├── Home.js
│   │   ├── ScanMedicine.js
│   │   └── NearbyPharmacy.js
│   │
│   └── App.js
│
└── package.json
```

---

## How the System Works

1. User scans or uploads an image of a medicine barcode
2. The barcode is detected by the system
3. The application searches the medicine in Firebase database
4. Medicine information is displayed to the user
5. The user can also find nearby pharmacies that sell the medicine

---

## Future Improvements

* Camera based real-time barcode scanning
* Google Maps pharmacy locator
* Medicine availability tracking
* User login and authentication

---

## Contributors

* Sakshi Falmari
* Vaishanavi Kenchi
* Shirisha Tumma
* Vaishali Chargundi

---

## License

This project is developed for academic purposes.


