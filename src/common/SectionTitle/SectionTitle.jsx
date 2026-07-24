import "./SectionTitle.css";

export default function SectionTitle({ badge, title, text }) {
  return (
    <div className="section-heading">
      {badge && <span className="badge">{badge}</span>}

      <h2>{title}</h2>

      {text && <p>{text}</p>}
    </div>
  );
}
