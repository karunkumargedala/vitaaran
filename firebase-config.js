// 1) Create a free project at console.firebase.google.com
// 2) Add a Web app, then paste its config values below
// 3) Enable Authentication (Email/Password) and Firestore Database
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDR-PabaaYTnZYFu0NGYNvan6uNlstlXN0', authDomain: 'stitch-house-ff7dc.firebaseapp.com', projectId: 'stitch-house-ff7dc', appId: '1:368810656018:web:e7eff74fb4060c3caa33cb'
};
if (FIREBASE_CONFIG.apiKey && window.firebase) {
  firebase.initializeApp(FIREBASE_CONFIG);
  window.SH_DB = firebase.firestore();
  window.SH_AUTH = firebase.auth();
}
