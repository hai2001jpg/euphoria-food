import {
    signInWithEmailAndPassword
} from "firebase/auth";

import { auth } from "@/lib/firebase";

async function login(email, password) {

    const userCredential =
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

    return userCredential.user;
}