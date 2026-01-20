import { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const handleCalculation = (operator) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult("❌ Invalid Input");
      return;
    }

    let calcResult;
    switch (operator) {
      case "+":
        calcResult = n1 + n2;
        break;
      case "-":
        calcResult = n1 - n2;
        break;
      case "*":
        calcResult = n1 * n2;
        break;
      case "/":
        calcResult = n2 !== 0 ? n1 / n2 : "❌ Cannot divide by zero";
        break;
      default:
        calcResult = "Error";
    }

    setResult(calcResult);
    setHistory([...history, `${n1} ${operator} ${n2} = ${calcResult}`]);
  };

  const clearAll = () => {
    setNum1("");
    setNum2("");
    setResult(null);
    setHistory([]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🧮 Simple Calculator</h1>
        <h6>Welcome to FSD Week-4</h6>

        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <div className="buttons">
          {["+", "-", "*", "/"].map((op) => (
            <button key={op} onClick={() => handleCalculation(op)}>
              {op}
            </button>
          ))}
          <button className="clear-btn" onClick={clearAll}>Clear</button>
        </div>

        {result !== null && <h3>Result: {result}</h3>}

        {history.length > 0 && (
          <div className="history">
            <h4>📜 Calculation History</h4>
            <ul>
              {history.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
