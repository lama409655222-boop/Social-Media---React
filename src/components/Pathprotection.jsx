import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { ContextUser } from "../contextUser/contextUser";

export default function Pathprotection({ children }) {
  const { token } = useContext(ContextUser);

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
}