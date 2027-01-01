import { createContext, useContext, useState } from "react";

interface AppContextType {
  user: string | null;
  setUser: (user: string | null) => void;
}



const AppContext = createContext<AppContextType | null>(null);



export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {


  const [user, setUser] = useState<string | null>("sahal");




  const value = {
    user,
    setUser,
  };



  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};





export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppContextProvider");
  }

  return context;
};