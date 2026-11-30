import React, { createContext, useContext } from "react";
import { useAuth } from "./AuthProvider";

const FocusSessionContext = createContext(null);

const FocusSessionProvider = ({ children }) => {
  const { currentUser, setCurrentUser, users, setUsers } = useAuth();
  const focusSessions = currentUser?.focusSessions ?? [];
  function makeFocusSession() {
    const newFocusSession = {
      name: "Untitled",
      id: crypto.randomUUID(),
      timer: 0,
      remainingSeconds: null,
      finished: false,
    };
    const updatedFocusSessions = [...focusSessions, newFocusSession];
    const updatedUser = {
      ...currentUser,
      focusSessions: updatedFocusSessions,
    };
    const updatedUsers = users.map((user) =>
      user.id === currentUser.id ? updatedUser : user,
    );
    setCurrentUser(updatedUser);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }
  function deleteFocusSession(id) {
    const targettedSesh = focusSessions.find((sesh) => sesh.id === id);
    const updatedFocusSessions = focusSessions.filter(
      (sesh) => sesh.id != targettedSesh.id,
    );
    const updatedUser = {
      ...currentUser,
      focusSessions: updatedFocusSessions,
    };
    const updatedUsers = users.map((user) =>
      user.id === currentUser.id ? updatedUser : user,
    );
    setCurrentUser(updatedUser);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }
  function renameFocusSession(id, name) {
    const targettedSesh = focusSessions.find((sesh) => sesh.id === id);
    const updatedSesh = {
      ...targettedSesh,
      name: name,
    };
    const updatedFocusSessions = focusSessions.map((sesh) =>
      sesh.id === id ? updatedSesh : sesh,
    );
    const updatedUser = {
      ...currentUser,
      focusSessions: updatedFocusSessions,
    };
    const updatedUsers = users.map((user) =>
      user.id === currentUser.id ? updatedUser : user,
    );
    setCurrentUser(updatedUser);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }
  function updateFocusSession(id, updates) {
    const targettedSesh = focusSessions.find((sesh) => sesh.id === id);
    const updatedSesh = {
      ...targettedSesh,
      ...updates,
    };
    const updatedFocusSessions = focusSessions.map((sesh) =>
      sesh.id === id ? updatedSesh : sesh,
    );
    const updatedUser = {
      ...currentUser,
      focusSessions: updatedFocusSessions,
    };
    const updatedUsers = users.map((user) =>
      user.id === currentUser.id ? updatedUser : user,
    );
    setCurrentUser(updatedUser);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }
  return (
    <FocusSessionContext.Provider
      value={{ makeFocusSession, deleteFocusSession, renameFocusSession, updateFocusSession }}
    >
      {children}
    </FocusSessionContext.Provider>
  );
};

export default FocusSessionProvider;

export function useFocusSession() {
  return useContext(FocusSessionContext);
}
