import HeroSection from "./HeroSection";
import { useState, useEffect } from "react";
import load from "../assets/loading-circle.gif";
const url =
  "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_5UAdEmBFeFo0dyCzTjWOaMCbmxxPIbPrCGrYCTmv";

export default function FetchData() {
  const [data, setData] = useState(null); // to store fetched data
  const [loading, setLoading] = useState(true); // to show loading state
  const [error, setError] = useState(null); // to capture any error
  const [curCodes, setCurCodes] = useState();
  const [exchangeRates, setExchangeRates] = useState();

  useEffect(() => {
    // define async function inside useEffect
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const jsonData = await response.json();
        setData(jsonData); // save data to state
        setCurCodes(Object.keys(jsonData.data));
        setExchangeRates(jsonData.data);
        console.log(jsonData.data);
      } catch (err) {
        setError(err.message); // capture error
      } finally {
        setLoading(false); // stop loading spinner
      }
    };

    fetchData(); // call the async function
  }, []); // empty dependency array → runs once on mount

  // if (loading) return <p>Loading...</p>;
  // if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <>
      <div className="overlay" style={{ display: loading ? "block" : "none" }}>
        <img src={load} alt="" />
      </div>
      {error && (
        <div className="error-box">
          <p>Error: {error}</p>
        </div>
      )}
      <HeroSection curCodes={curCodes} exchangeRates={exchangeRates} />
    </>
  );
}
