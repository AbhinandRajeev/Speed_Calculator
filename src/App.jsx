import React, { useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Calculator() {
  const speedRef = useRef();
  const distanceRef = useRef();
  const timeRef = useRef();
  const [result, setResult] = useState("");

  const calculate = () => {
    const speed = speedRef.current.value;
    const distance = distanceRef.current.value;
    const time = timeRef.current.value;

    if (speed === "" && distance !== "" && time !== "") {
      const s = distance / (time / 60);
      setResult(`Speed = ${s} km/h`);
    } 
    else if (distance === "" && speed !== "" && time !== "") {
      const d = speed * (time / 60);
      setResult(`Distance = ${d} km`);
    } 
    else if (time === "" && speed !== "" && distance !== "") {
      const t = (distance / speed) * 60;
      setResult(`Time = ${t} minutes`);
    } 
    else {
      setResult("Enter any two values only");
    }
  };

  const resetCalculator = () => {
    speedRef.current.value = "";
    distanceRef.current.value = "";
    timeRef.current.value = "";
    setResult("");
  };

  return (
    <div className="border p-4 text-center mt-5">
      <h1 className="mb-4">Speed Calculator</h1>

      <div className="mb-2">
        <label className="speed">Speed: </label>
        <input
          type="number"
          placeholder="km/h"
          ref={speedRef}
          
        />
      </div>

      <div className="mb-2">
        <label className="distance">Distance: </label>
        <input
          type="number"
          placeholder="km"
          ref={distanceRef}
          
        />
      </div>

      <div className="mb-3">
        <label className="time">Time: </label>
        <input
          type="number"
          placeholder="minutes"
          ref={timeRef}
          
        />
      </div>

      <div>
        <button className="btn btn-primary me-2" onClick={calculate}>
          Calculate
        </button>
        <button className="btn btn-danger" onClick={resetCalculator}>
          Reset
        </button>
      </div>

      {result && <p className="mt-3 fw-bold">{result}</p>}
    </div>
  );
}

export default Calculator;
