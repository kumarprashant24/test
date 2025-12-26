import  { useState } from "react";

const FloatingApp = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px", // change to top, left, etc.
        right: "20px",
        width: isExpanded ? "350px" : "60px",
        height: isExpanded ? "400px" : "60px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        zIndex: 9999,
        transition: "all 0.3s ease",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: "#0072CE",
          color: "#fff",
          padding: "10px",
          cursor: "pointer",
          textAlign: "center",
        }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {isExpanded ? "Floating App (Click to Minimize)" : "Open"}
      </div>

      {/* Body */}
      {isExpanded && (
        <div style={{ padding: "10px", flex: 1 }}>
          <p>Hello! This is a floating HubSpot app iframe.</p>
          <button
            style={{
              padding: "8px 16px",
              backgroundColor: "#FF7A59",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
            onClick={() => alert("Button clicked!")}
          >
            Click Me
          </button>
        </div>
      )}
    </div>
  );
};

export default FloatingApp;
