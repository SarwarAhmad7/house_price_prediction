import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [Alllocation, setAllLocation] = useState();
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const [sqft, setSqft] = useState(1000);
  const [bhk, setBhk] = useState(2);
  const [bath, setBath] = useState(2);
  const [singleLocation, setSingleLocation] = useState("");
  const [price, setPrice] = useState("");
  const options = [1, 2, 3, 4, 5];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:5000/get_location_name");
        const data = await response.json();
        setLoading(false);
        setAllLocation(data.location);
      } catch (error) {
        setLoading(false);
        setError(true);
        console.log(error);
      }
    };
    fetchData();
  }, []);

  if (error) {
    return <div className="error">Something went wrong...</div>;
  }

  if (!location || loading) {
    return <div className="loading">Loading...</div>;
  }
  const handleEstimate = async (e) => {
    e.preventDefault();
    if (!sqft || !bhk || !bath || !singleLocation) {
      alert("Please fill all the fields");
      return;
    }

    const data = {
      total_sqft: parseFloat(sqft),
      bhk: parseInt(bhk),
      bath: parseInt(bath),
      location: singleLocation,
    };

    try {
      const response = await fetch("http://localhost:5000/predict_home_price", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setPrice(`₹${result.estimated_price.toFixed(2)} Lakhs`);
    } catch (error) {
      console.error("Error fetching price:", error);
      setPrice("Error: Could not estimate price.");
    }
  };

  return (
    <div className="container">
      <h1>Banglore House Price Prediction</h1>
      <div className="img"></div>

      <form className="form" onSubmit={handleEstimate}>
        <h2>Area (Square Feet)</h2>
        <input
          className="area"
          type="number"
          id="uiSqft"
          name="Squareft"
          value={sqft}
          onChange={(e) => setSqft(e.target.value)}
        />

        <h2>BHK</h2>
        <div className="switch-field">
          {options.map((num) => (
            <div key={num}>
              <input
                type="radio"
                id={`radio-bhk-${num}`}
                name="uiBHK"
                value={num}
                checked={bhk === num}
                onChange={() => setBhk(num)}
              />
              <label htmlFor={`radio-bhk-${num}`}>{num}</label>
            </div>
          ))}
        </div>

        <h2>Bath</h2>
        <div className="switch-field">
          {options.map((num) => (
            <div key={num}>
              <input
                type="radio"
                id={`radio-bath-${num}`}
                name="uiBathrooms"
                value={num}
                checked={bath === num}
                onChange={() => setBath(num)}
              />
              <label htmlFor={`radio-bath-${num}`}>{num}</label>
            </div>
          ))}
        </div>

        <h2>Location</h2>
        <select
          className="location"
          id="uiLocations"
          value={singleLocation}
          onChange={(e) => setSingleLocation(e.target.value)}
        >
          <option value="" disabled>
            Choose a Location
          </option>
          {Alllocation.map((location, index) => (
            <option key={index} value={location}>
              {location}
            </option>
          ))}
        </select>

        <button className="submit" type="submit">
          Estimate Price
        </button>

        <div id="uiEstimatedPrice" className="result">
          <h2>{price}</h2>
        </div>
      </form>
    </div>
  );
}

export default App;
