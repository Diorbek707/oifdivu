import "./App.css";

function App() {
  return (
    <div className="hero">
      <div className="overlay" />

      <div className="content">
        <h1>Download the app now</h1>
        <p>
          Available on your favorite store. <br />
          Start your premium experience now
        </p>

        <div className="buttons">
          <button className="btn playstore">Playstore</button>
          <button className="btn appstore">App Store</button>
        </div>
      </div>
    </div>
  );
}

export default App;
