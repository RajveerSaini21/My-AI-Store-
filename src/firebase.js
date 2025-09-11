// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//     apiKey: "AIzaSyAaPy7d6iBs8qC2DmD9NLtujxvJq9oiPMs",
//     authDomain: "ai-agent-6bd3a.firebaseapp.com",
//     projectId: "ai-agent-6bd3a",
//     storageBucket: "ai-agent-6bd3a.appspot.com",
//     messagingSenderId: "924791289545",
//     appId: "1:924791289545:web:80bc0ddd7d9e7dd83b3f18",
//     measurementId: "G-E0ZPGMTXGS"
// };

// const app = initializeApp(firebaseConfig);

// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export default app;
// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAaPy7d6iBs8qC2DmD9NLtujxvJq9oiPMs",
    authDomain: "ai-agent-6bd3a.firebaseapp.com",
    projectId: "ai-agent-6bd3a",
    storageBucket: "ai-agent-6bd3a.appspot.com",
    messagingSenderId: "924791289545",
    appId: "1:924791289545:web:80bc0ddd7d9e7dd83b3f18",
    measurementId: "G-E0ZPGMTXGS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// ✅ Setup reCAPTCHA (invisible)
export const setupRecaptcha = () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "invisible",
      callback: (response) => {
        console.log("reCAPTCHA solved:", response);
      },
    });
  }
};

export default app;
