import { createContext, useContext, useState } from "react";
import { useNavigate, type NavigateFunction } from "react-router";


interface AppContextType {
  user: string | null;
  setUser: (user: string | null) => void;
  navigate: NavigateFunction;
  


}



const AppContext = createContext<AppContextType | null>(null);



export const AppContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {


  const [user, setUser] = useState<string | null>("sahal");
  
  const navigate=useNavigate()






  const value = {
    user,
    setUser,
    navigate
  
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