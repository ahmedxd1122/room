importScripts(
  "https://www.gstatic.com/firebasejs/9.10.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.10.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyAVOxFKa7agjW-ZOhBBb_JJM2z6ZzuI_4o",
  appId: "1:668960223174:web:7b78909202895919e4ccc7",
  messagingSenderId: "668960223174",
  projectId: "thanda-x",
  authDomain: "thanda-x.firebaseapp.com",
  databaseURL: "https://thanda-x.firebaseio.com",
  storageBucket: "thanda-x.appspot.com",
  measurementId: "G-X7Z4Y7SQMN",
});
// Necessary to receive background messages:
const messaging = firebase.messaging();

// Optional:
messaging.onBackgroundMessage((m) => {
  console.log("onBackgroundMessage", m);
});
