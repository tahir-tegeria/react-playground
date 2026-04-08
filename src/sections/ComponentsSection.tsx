// Explore: Button, Card, Input components
// Each component accepts props — try changing the values and see what updates in the UI.

import { useState } from "react";
import { Button, Card, Input } from "../components";

const ComponentsSection = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <section>
      <h2>Components</h2>

      <h3>Button</h3>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Button label="Primary" onClick={() => alert("Primary clicked!")} />
        <Button label="Secondary" onClick={() => alert("Secondary clicked!")} variant="secondary" />
        <Button label="Disabled" onClick={() => {}} disabled />
      </div>

      <h3>Input</h3>
      <div style={{ maxWidth: 300 }}>
        <Input
          label="Type something"
          value={inputValue}
          onChange={setInputValue}
          placeholder="Start typing..."
        />
        {inputValue && (
          <p style={{ marginTop: 8, color: "#6b7280", fontSize: 13 }}>
            You typed: <strong>{inputValue}</strong>
          </p>
        )}
      </div>

      <h3>Card</h3>
      <Card
        title="Example Card"
        description="Cards are great for displaying grouped information. The footer prop is optional."
        footer={<Button label="Learn more" onClick={() => alert("Card action!")} />}
      />
    </section>
  );
};

export default ComponentsSection;
