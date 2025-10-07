import flag from "../assets/flag.svg";
import { useState } from "react";
import arrow from "../assets/drop.svg";

export default function InputField({ text, initialValue = "" }) {
  const [isDropped, setIsDropped] = useState(false);
  const [fromAmount, setFromAmount] = useState(initialValue);

  return (
    <div className="input-field">
      <label>{text}</label>
      <input type="text" value={fromAmount} placeholder="7175.00" />
      <div className="sfield">
        <span className="flag-box">
          <img src={flag} alt="" />
        </span>
        <span>INR</span>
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
            <option value="">option 1</option>
            <option value="">option 2</option>
          </div>
        )}
      </div>
    </div>
  );
}
