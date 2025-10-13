// import flag from "../assets/flag.svg";
import { useState, useEffect } from "react";
import arrow from "../assets/drop.svg";

export default function InputField({
  text,
  amount,
  curCodes,
  onSetAmount,
  bool,
  setBool,
  currency,
  onSetCurrency,
}) {
  const [isDropped, setIsDropped] = useState(false);

  const [flag, setFlag] = useState("");

  useEffect(() => {
    const fetchFlag = async (currencyCode, func) => {
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/currency/${currency}`
        );
        const data = await res.json();
        if (data && data[0]?.flags?.png) {
          setFlag(data[0].flags.png);
        } else {
          setFlag(""); // fallback if not found
        }
      } catch (error) {
        console.error("Error fetching flag:", error);
        setFlag("");
      }
    };
    fetchFlag(currency, setFlag);
    // fetchFlag(toCurrency, setToFlag);
  }, [currency]);

  return (
    <div className="input-field">
      <label>{text}</label>
      <input
        type="number"
        value={amount}
        onChange={(e) => {
          onSetAmount(e.target.value);
          setBool(bool);
        }}
      />
      <div className="sfield">
        <span className="flag-box" style={{ backgroundImage: `url(${flag}` }}>
          {/* <img alt="" className="apiFlag" /> */}
        </span>
        <span>{currency}</span>
        <span>
          <img
            src={arrow}
            alt=""
            className="icon"
            onClick={() => setIsDropped((prev) => !prev)}
          />
        </span>
        {isDropped && (
          <div className="data">
            {curCodes.map((item) => (
              <div>
                <span
                  className="flag-box"
                  style={{ backgroundImage: `url(${flag}` }}
                ></span>
                <option
                  key={item}
                  onClick={() => {
                    onSetCurrency(item);
                    setIsDropped(false);
                    setBool(bool);
                  }}
                >
                  {item}
                </option>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
