import { useEffect,useState } from "react";


function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://cdn.moneyconvert.net/api/latest.json")
      .then((res) => res.json())
      .then((res) => {
        setData(res.rates);
        console.log(data);
        
      })
      .catch((error) => console.log(error));
  }, [currency]);

  return data;
}

export default useCurrencyInfo;

