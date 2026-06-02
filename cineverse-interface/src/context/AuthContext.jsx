import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext =
  createContext({});

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "user"
        )
      )
    );

  const signIn = (data) => {
    localStorage.setItem(
      "user",
      JSON.stringify(data)
    );

    localStorage.setItem(
      "token",
      data.token
    );

    setUser(data);
  };

  const updateUser = (
    newData
  ) => {
    const updatedUser = {
      ...user,
      ...newData,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(
        updatedUser
      )
    );

    setUser(updatedUser);
  };

  const logout = () => {
    localStorage.removeItem(
      "user"
    );

    localStorage.removeItem(
      "token"
    );

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () =>
  useContext(AuthContext);