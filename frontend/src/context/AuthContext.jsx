import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser,
} from "../services/api";


const AuthContext = createContext(null);


export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [loading, setLoading] =
    useState(true);


  // ====================================================
  // RESTORE LOGIN
  // ====================================================

  useEffect(() => {

    const restoreSession =
      async () => {

        const token =
          localStorage.getItem(
            "access_token"
          );


        if (!token) {

          setLoading(false);

          return;
        }


        try {

          const data =
            await getCurrentUser();


          const currentUser =
            data?.user || data;


          setUser(currentUser);

        } catch (error) {

          console.warn(
            "Session restore failed:",
            error
          );


          logoutUser();

          setUser(null);

        } finally {

          setLoading(false);

        }

      };


    restoreSession();

  }, []);


  // ====================================================
  // LOGIN
  // ====================================================

  const login = async (
    email,
    password
  ) => {

    const data =
      await loginUser(
        email,
        password
      );


    const loggedInUser =
      data?.user ||
      data?.current_user;


    if (loggedInUser) {

      setUser(loggedInUser);

    } else {

      // If backend only returns token,
      // get the current user

      try {

        const current =
          await getCurrentUser();


        setUser(
          current?.user || current
        );

      } catch {

        setUser({
          email,
        });

      }

    }


    return data;

  };


  // ====================================================
  // REGISTER
  // ====================================================

  const register = async (
    name,
    email,
    password
  ) => {

    const data =
      await registerUser({
        name,
        email,
        password,
      });


    return data;

  };


  // ====================================================
  // LOGOUT
  // ====================================================

  const logout = () => {

    logoutUser();

    setUser(null);

  };


  // ====================================================
  // CONTEXT
  // ====================================================

  return (

    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        register,
        logout,
        loading,
        isLoggedIn: Boolean(user),
      }}
    >

      {children}

    </AuthContext.Provider>

  );

}


// ======================================================
// HOOK
// ======================================================

export function useAuth() {

  const context =
    useContext(AuthContext);


  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }


  return context;

}


export default AuthContext;