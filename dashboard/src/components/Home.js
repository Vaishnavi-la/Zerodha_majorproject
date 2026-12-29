import React, { useContext } from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import Login from "./Login";
import { GeneralContext, GeneralContextProvider } from "./GeneralContext";

const AppContent = () => {
  const { user } = useContext(GeneralContext);
  if (!user) return <Login />;

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

const Home = () => {
  return (
    <GeneralContextProvider>
      <AppContent />
    </GeneralContextProvider>
  );
};

export default Home;
