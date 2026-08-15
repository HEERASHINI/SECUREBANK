import {
  createContext,
  useContext,
  useState
} from "react";


import {
  loginUser,
  registerUser
} from "../services/authService";


const AuthContext =
  createContext(null);


export const AuthProvider =
  ({ children }) => {

    const [user, setUser] =
      useState(() => {

        try {

          const saved =
            localStorage.getItem(
              "user"
            );

          return saved
            ? JSON.parse(saved)
            : null;

        } catch {

          return null;

        }

      });


    const [token, setToken] =
      useState(() =>
        localStorage.getItem(
          "token"
        )
      );


    const login =
      async (
        email,
        password
      ) => {

        const data =
          await loginUser({
            email,
            password
          });


        localStorage.setItem(
          "token",
          data.token
        );


        localStorage.setItem(
          "user",
          JSON.stringify(
            data.user
          )
        );


        setToken(
          data.token
        );

        setUser(
          data.user
        );


        return data;

      };


    const register =
      async data => {

        return await registerUser(
          data
        );

      };


    const logout = () => {

      localStorage.removeItem(
        "token"
      );

      localStorage.removeItem(
        "user"
      );

      setToken(null);

      setUser(null);

    };


    return (

      <AuthContext.Provider
        value={{
          user,
          token,
          login,
          register,
          logout,
          isAuthenticated:
            Boolean(token)
        }}
      >

        {children}

      </AuthContext.Provider>

    );

  };


export const useAuth =
  () =>
    useContext(
      AuthContext
    );