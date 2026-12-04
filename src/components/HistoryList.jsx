import HistoryItemCard from "./HistoryItemCard.jsx";

export default function HistoryList({ items, onDelete, deletingId }) {
  if (items.length === 0) {
    return <p>You have no saved analyses yet.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <HistoryItemCard
          key={item.id}
          item={item}
          onDelete={onDelete}
          deleting={deletingId === item.id}
        />
      ))}
    </ul>
  );
}
