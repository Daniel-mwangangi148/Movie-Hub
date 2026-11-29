import {
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  collection,
} from "firebase/firestore";

import { auth, db } from "../firebase/firebase";

// Save each user's favorites in their own Firestore collection.
// Save a favorite
export async function addFavorite(movie) {
  const user = auth.currentUser;

  if (!user) return;

  await setDoc(
    doc(
      db,
      "users",
      user.uid,
      "favorites",
      movie.id.toString()
    ),
    movie
  );
}

// Remove a favorite
export async function removeFavorite(movieId) {
  const user = auth.currentUser;

  if (!user) return;

  await deleteDoc(
    doc(
      db,
      "users",
      user.uid,
      "favorites",
      movieId.toString()
    )
  );
}

// Get all favorites
export async function getUserFavorites() {
  // Avoid a database request when nobody is signed in.
  const user = auth.currentUser;

  if (!user) return [];

  const snapshot = await getDocs(
    collection(
      db,
      "users",
      user.uid,
      "favorites"
    )
  );

  return snapshot.docs.map((doc) => doc.data());
}
