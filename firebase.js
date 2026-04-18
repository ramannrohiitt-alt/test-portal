var firebaseConfig = {
  apiKey: "AIzaSyDBAp7bQMg108t2bPjvDyDf9YzHuq-A5mM",
  authDomain: "test-portal-fa144.firebaseapp.com",
  projectId: "test-portal-fa144",
  storageBucket: "test-portal-fa144.firebasestorage.app",
  messagingSenderId: "539257159424",
  appId: "1:539257159424:web:5927ba9b3cc73d21fbfde5"
};

firebase.initializeApp(firebaseConfig);

// 🔥 IMPORTANT
const db = firebase.firestore();
const auth = firebase.auth();
