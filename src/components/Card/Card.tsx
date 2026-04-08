interface CardProps {
  title: string;
  description: string;
  footer?: React.ReactNode;
}

const Card = ({ title, description, footer }: CardProps) => {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        padding: 16,
        maxWidth: 320,
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ margin: "0 0 8px", fontSize: 16 }}>{title}</h3>
      <p style={{ margin: "0 0 12px", color: "#6b7280", fontSize: 14 }}>{description}</p>
      {footer && <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: 12 }}>{footer}</div>}
    </div>
  );
};

export default Card;
