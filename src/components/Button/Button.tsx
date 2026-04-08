interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

const Button = ({ label, onClick, variant = "primary", disabled = false }: ButtonProps) => {
  const styles: React.CSSProperties = {
    padding: "8px 16px",
    borderRadius: 6,
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    backgroundColor: variant === "primary" ? "#3b82f6" : "#e5e7eb",
    color: variant === "primary" ? "#fff" : "#111",
    fontWeight: 600,
    fontSize: 14,
  };

  return (
    <button style={styles} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
};

export default Button;
