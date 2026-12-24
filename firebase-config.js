// ============================================================
//  অফিস আপ্যায়ন খরচ: Firebase সংযোগের তথ্য
//  (এই মানগুলো গোপন নয়, ডেটার সুরক্ষা দেয় firestore.rules)
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBaqQPAkhxYYTwXRzeX6RwPbv9U_INqaCE",
  authDomain: "office-cost.firebaseapp.com",
  projectId: "office-cost",
  storageBucket: "office-cost.firebasestorage.app",
  messagingSenderId: "898125761889",
  appId: "1:898125761889:web:a35a57c2a530c19a558920"
};

// ইউজারনেম দিয়ে লগইন করলে ভেতরে ইউজারনেম@এই-ডোমেইন ইমেইল হিসেবে ধরা হয়।
// (আসল ইমেইল দিলে সেটাই ব্যবহার হয়, তখন পাসওয়ার্ড ভুলে গেলে রিসেট ইমেইল যায়)
window.APP_DOMAIN = "office-cost.app";

// অ্যাডমিনের ইমেইল (Firebase-এর Authentication -> Users-এ ঠিক এই ইমেইলেই অ্যাকাউন্ট খুলবেন)
window.ADMIN_EMAILS = ["ciplcadmin@gmail.com"];
