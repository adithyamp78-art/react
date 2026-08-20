import { useState, useEffect } from "react";

function TitleChanger() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <div style={{ padding: "20px" }}>
      <h2>Page Title Changer </h2>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="enter page title..."
        style={{ padding: "8px", fontSize: "15px", width: "260px" }}
      />
      <p>
        current tab title:
        <strong>{title}</strong>
      </p>
    </div>
  );
}
export default TitleChanger;
