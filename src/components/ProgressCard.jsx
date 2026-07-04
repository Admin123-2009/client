import "../styles/Dashboard.css";

function ProgressCard({ title, value }) {
  return (
    <div className="progress-card">
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}

export default ProgressCard;