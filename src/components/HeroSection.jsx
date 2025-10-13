import InputField from "./InputField";
import doubleArrow from "../assets/double-arrow.svg";
import Button from "./Button";
import { useEffect, useState } from "react";

export default function HeroSection({ curCodes, exchangeRates }) {
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [amountInFrom, setAmountInFrom] = useState(true);
  const [fromAmount, setFromAmount] = useState(1);
  const [toAmount, setToAmount] = useState(1);

  useEffect(() => {
    if (
      !exchangeRates ||
      !exchangeRates[fromCurrency] ||
      !exchangeRates[toCurrency]
    )
      return;
    if (amountInFrom) {
      setToAmount(
        currencyConverter(fromAmount, fromCurrency, toCurrency, exchangeRates)
      );
    } else {
      setFromAmount(
        currencyConverter(toAmount, toCurrency, fromCurrency, exchangeRates)
      );
    }
  }, [
    fromAmount,
    toAmount,
    fromCurrency,
    toCurrency,
    amountInFrom,
    exchangeRates,
  ]);

  function currencyConverter(amount, fromCurrency, toCurrency, rates) {
    return ((amount / rates[fromCurrency]) * rates[toCurrency]).toFixed(3);
  }

  return (
    <main className="hero-section">
      <div className="text-box">
        <h2>Convert USD for Today's exchange rates</h2>
        <p>
          Convert popular currencies at effective exchange rates with our
          currency converter calculator.
        </p>
        <div className="input-box">
          <InputField
            text="Send Amount"
            amount={fromAmount}
            curCodes={curCodes}
            onSetAmount={setFromAmount}
            bool={true}
            setBool={setAmountInFrom}
            currency={fromCurrency}
            onSetCurrency={setFromCurrency}
          />
          <span>
            <img src={doubleArrow} alt="" className="icon" />
          </span>

          <InputField
            text="Reciever gets"
            curCodes={curCodes}
            amount={toAmount}
            onSetAmount={setToAmount}
            bool={false}
            setBool={setAmountInFrom}
            currency={toCurrency}
            onSetCurrency={setToCurrency}
          />
        </div>
        <Button className="send-button">Send Money</Button>
      </div>
      <div className="image-box"></div>
    </main>
  );
}
