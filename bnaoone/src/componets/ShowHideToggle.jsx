import { useState } from "react";

function ShowHideToggle() {
  const [showMessage, setShowMessage] = useState(false);

  const handleToggle = () => {
    setShowMessage(!showMessage);
  };

  return (
    <div className="div">
      <h2>Show/Hide Toggle</h2>

      <button onClick={handleToggle}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      {showMessage && (
        <p>🎉 Welcome! This message is now visible.</p>
      )}
    </div>
  );
}

export default ShowHideToggle;