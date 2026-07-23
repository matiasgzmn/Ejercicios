import { useState } from "react";

function Conversor() {
  const [celsius, setCelsius] = useState("");

  const fahrenheit =
    celsius === ""
      ? ""
      : (Number(celsius) * 9) / 5 + 32;

  return (
    <div>
      <h2>Conversor Celsius → Fahrenheit</h2>

      <input
        type="number"
        value={celsius}
        onChange={(e) => setCelsius(e.target.value)}
      />

      <h3>
        Fahrenheit: {fahrenheit}
      </h3>
    </div>
  );
}

export default Conversor;