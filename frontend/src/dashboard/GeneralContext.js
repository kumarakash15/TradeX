
import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  openSellWindow: () => {},
  closeSellWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [selectedStock, setSelectedStock] = useState(null);
  const [activeWindow, setActiveWindow] = useState("");

  const openBuyWindow = (uid, price) => {
    setSelectedStock({ uid, price });
    setActiveWindow("BUY");
  };

  const openSellWindow = (uid, price) => {
    setSelectedStock({ uid, price });
    setActiveWindow("SELL");
  };

  const closeBuyWindow = () => {
    setActiveWindow("");
    setSelectedStock(null);
  };

  const closeSellWindow = () => {
    setActiveWindow("");
    setSelectedStock(null);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow,
        closeBuyWindow,
        openSellWindow,
        closeSellWindow,
      }}
    >
      {children}

      {activeWindow === "BUY" && selectedStock && (
        <BuyActionWindow
          uid={selectedStock.uid}
          initialPrice={selectedStock.price}
        />
      )}

      {activeWindow === "SELL" && selectedStock && (
        <SellActionWindow
          uid={selectedStock.uid}
          initialPrice={selectedStock.price}
        />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;