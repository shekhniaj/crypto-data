import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext();

export const apiKey = "CG-W3ijQmQJ3aoDNgG6vSypu5U1";

const CoinContexProvider = ({ children }) => {
  const [allCoin, setAllCoin] = useState([]);
  const [currency, setCurrency] = useState({
    name: "usd",
    symbol: "$",
  });

  useEffect(() => {
    const fetchCoins = async () => {
      const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`;
      const options = {
        method: "GET",
        headers: { "x-cg-demo-api-key": apiKey },
        body: undefined,
      };

      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setAllCoin(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCoins();
  }, [currency]);

  const contextValue = {
    allCoin,
    currency,
    setCurrency,
  };

  return (
    <CoinContext.Provider value={contextValue}>{children}</CoinContext.Provider>
  );
};

export default CoinContexProvider;
