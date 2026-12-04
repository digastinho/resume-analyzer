import { Link } from "react-router-dom";

export default function HistoryItemCard({ item, onDelete, deleting }) {
  const date = item.createdAt?.toDate().toLocaleString() ?? "";

  return (
    <li>
      <h3>{item.title}</h3>
      <p>
        {item.analysisType} · {date}
      </p>
      <Link to={`/history/${item.id}`}>View</Link>{" "}
      <button
        type="button"
        onClick={() => onDelete(item.id)}
        disabled={deleting}
      >
        {deleting ? "Deleting…" : "Delete"}
      </button>
    </li>
  );
}
