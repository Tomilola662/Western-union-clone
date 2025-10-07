import InputField from "./InputField";
import doubleArrow from "../assets/double-arrow.svg";
import Button from "./Button";
import { useEffect, useState } from "react";
const url =
  "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_5UAdEmBFeFo0dyCzTjWOaMCbmxxPIbPrCGrYCTmv";

export default function HeroSection() {
  // const [data, setData] = useState(null); // to store fetched data
  // const [loading, setLoading] = useState(true); // to show loading state
  // const [error, setError] = useState(null); // to capture any error

  // useEffect(() => {
  //   // define async function inside useEffect
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch(url);
  //       if (!response.ok) {
  //         throw new Error(`HTTP error! Status: ${response.status}`);
  //       }

  //       const jsonData = await response.json();
  //       setData(jsonData); // save data to state
  //       console.log(jsonData);
  //     } catch (err) {
  //       setError(err.message); // capture error
  //     } finally {
  //       setLoading(false); // stop loading spinner
  //     }
  //   };

  //   fetchData(); // call the async function
  // }, []); // empty dependency array → runs once on mount

  // Conditional rendering
  // if (loading) return <p>Loading...</p>;
  // if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <main className="hero-section">
      <div className="text-box">
        <h2>Convert USD for Today's exchange rates</h2>
        <p>
          Convert popular currencies at effective exchange rates with our
          currency converter calculator.
        </p>
        <div className="input-box">
          <InputField text="Send Amount" initialValue={225.0} />
          <span>
            <img src={doubleArrow} alt="" className="icon" />
          </span>
          <InputField text="Reciever gets" />
        </div>
        <Button className="send-button">Send Money</Button>
      </div>
      <div className="image-box"></div>
    </main>
  );
}
