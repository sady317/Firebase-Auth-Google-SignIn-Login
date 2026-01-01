import {
  createUserWithEmailAndPassword,
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import React, { createContext, useEffect, useState } from "react";
import { app } from "../Firebase/firebase.config";
import PropTypes from "prop-types";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState();
  const [isLoading, setIsLoading] = useState(false);

  //   Google Auth start
  const auth = getAuth(app);
  const googleProvider = new GoogleAuthProvider();

  const handleSignInBtn = () => {
    return signInWithPopup(auth, googleProvider);
  };
  //   Google Auth End

  const handleAuthWithEmailAndPass = (email, passwords) => {
    setIsLoading(true);
    return createUserWithEmailAndPassword(auth, email, passwords);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return () => unSubscribe();
  }, [auth]);

  const authInfo = {
    handleSignInBtn,
    user,
    handleAuthWithEmailAndPass,
    isLoading,
  };

  //   Email & password Auth Start

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
}

AuthProvider.prototype = {
  children: PropTypes.children,
};
export default AuthProvider;
