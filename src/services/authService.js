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

// Create an account, set its display name, and send its verification email.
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

// Sign in with the email and password supplied in the login form.
export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(
    auth,
    email,
    password
  );
};

// Open Google's sign-in window and return the account it verifies.
export const loginWithGoogle = () => {
  return signInWithPopup(
    auth,
    googleProvider
  );
};

// End the current Firebase session.
export const logoutUser = () => {
  return signOut(auth);
};

// Send another verification email to the signed-in account.
export const resendVerificationEmail = async () => {
  if (!auth.currentUser) return;

  await sendEmailVerification(auth.currentUser);
};

// Ask Firebase to send a password reset link to the given address.
export const resetPassword = async (email) => {
  await sendPasswordResetEmail(auth, email);
};
