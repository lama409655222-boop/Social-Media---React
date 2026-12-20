import { createContext, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ContextUser = createContext(null);

export default function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("UserData");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem("Usertoken"));

  return (
    <ContextUser.Provider value={{ user, setUser, token, setToken }}>
      {children}
    </ContextUser.Provider>
  );
}