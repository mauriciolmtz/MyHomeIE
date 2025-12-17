import { Injectable } from '@angular/core';
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword,  } from "firebase/auth";

@Injectable({
  providedIn: 'root',
})
export class Identity {
  private firebaseConfig = {
    apiKey: "AIzaSyAu_Sc84gIc3tYRGaXcgGhjfKaAaVs8bOw",
    authDomain: "myhome10631441-ionic.firebaseapp.com",
    projectId: "myhome10631441-ionic",
    storageBucket: "myhome10631441-ionic.firebasestorage.app",
    messagingSenderId: "482724222586",
    appId: "1:482724222586:web:b7dfbd822e36f0db004dc3"
  };
  private app: any;

  constructor() {
    this.app = initializeApp(this.firebaseConfig);
    
  }

  login(email: string, password: string) {
    const auth = getAuth(this.app);
    signInWithEmailAndPassword(auth, email, password)
    .then ((userCredential) => {
      // Signed in 
      debugger
      const user = userCredential.user;
      console.log('Login successful:', user);
    })
    .catch((error) => {
      debugger
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error('Login failed:', errorCode, errorMessage);
    });
  }

  register (email: string, password: string) {
    const auth = getAuth(this.app);
    createUserWithEmailAndPassword(auth, email, password)
    .then ((userCredential) => {
      debugger
      // Registered in
      const user = userCredential.user;
      console.log('Registration successful:', user);
    })
    .catch((error) => { // error handling
      debugger
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error('Registration failed:', errorCode, errorMessage);
    });
  }

 
}
