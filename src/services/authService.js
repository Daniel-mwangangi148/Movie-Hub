import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";

import { auth } from "../firebase/firebase";
import { sendPasswordResetEmail } from "firebase/auth";

const googleProvider = new GoogleAuthProvider();

export const registerUser = async (name, email, password) => {
  try {
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    console.log("User created successfully.");

    await updateProfile(userCredential.user, {
      displayName: name,
    });

    console.log("Profile updated successfully.");

    await sendEmailVerification(userCredential.user);

    console.log("Verification email sent successfully.");

    return userCredential.user;

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    throw error;
  }
};

export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(
    auth,
    email,
    password
  );
};

export const loginWithGoogle = () => {
  return signInWithPopup(
    auth,
    googleProvider
  );
};

export const logoutUser = () => {
  return signOut(auth);
};

export const resendVerificationEmail = async () => {
  if (!auth.currentUser) return;

  await sendEmailVerification(auth.currentUser);
};

export const resetPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};