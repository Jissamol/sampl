import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./firebase";

const provider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);
  const user = result.user;

  const userData = {
    uid: user.uid,
    name: user.displayName,
    email: user.email,
    photo: user.photoURL
  };

  localStorage.setItem("user", JSON.stringify(userData));
  localStorage.setItem("loggedIn", "true");

  return userData;
};
