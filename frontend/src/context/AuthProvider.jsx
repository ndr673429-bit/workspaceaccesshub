import { useState } from "react";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser
      ? JSON.parse(storedUser)
      : null;
  });
  function loginUser(authData) {
    localStorage.setItem(
      "accessToken",
      authData.accessToken
    );
    localStorage.setItem(
      "refreshToken",
      authData.refreshToken
    );
    localStorage.setItem(
      "user",
      JSON.stringify(authData.user)
    );
    setUser(authData.user);
  }
  function logoutUser() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    setUser(null);
  }
  return (
    <AuthContext.Provider
      value={{
        user,
        loginUser,
        logoutUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export default AuthProvider;