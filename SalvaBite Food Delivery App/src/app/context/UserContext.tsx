import { createContext, useContext, useState, ReactNode } from "react";

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
}

interface UserContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  registerUser: (user: UserProfile) => void;
  findUserByEmail: (email: string) => UserProfile | undefined;
}

const defaultUser: UserProfile = {
  name: "María González",
  email: "maria.gonzalez@email.com",
  phone: "+506 8888-8888",
  location: "San José, Costa Rica",
  bio: "Apasionada por la sostenibilidad y el medio ambiente. Me encanta descubrir nuevos restaurantes y salvar comida.",
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile>(defaultUser);
  // Directorio en memoria de usuarios registrados en esta sesión, indexado por correo.
  const [directory, setDirectory] = useState<Record<string, UserProfile>>({
    [normalizeEmail(defaultUser.email)]: defaultUser,
  });

  const registerUser = (user: UserProfile) => {
    setDirectory((prev) => ({ ...prev, [normalizeEmail(user.email)]: user }));
  };

  const findUserByEmail = (email: string) => {
    return directory[normalizeEmail(email)];
  };

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, registerUser, findUserByEmail }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
