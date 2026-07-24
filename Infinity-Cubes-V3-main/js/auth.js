import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// SIGN UP

window.signup = async () => {

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    try{

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await setDoc(doc(db,"users",userCredential.user.uid),{

            name:name,
            email:email,
            joined:new Date().toISOString()

        });

        alert("Account Created!");

    }catch(err){

        alert(err.message);

    }

};

// LOGIN

window.login = async ()=>{

    const email=document.getElementById("loginEmail").value;

    const password=document.getElementById("loginPassword").value;

    try{

        await signInWithEmailAndPassword(auth,email,password);

    }catch(err){

        alert(err.message);

    }

};

// LOGOUT

window.logout=()=>{

    signOut(auth);

};

onAuthStateChanged(auth,async(user)=>{

    if(user){

        const snap=await getDoc(doc(db,"users",user.uid));

        if(snap.exists()){

            console.log(snap.data());

        }

    }

});