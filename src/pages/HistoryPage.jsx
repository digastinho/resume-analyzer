import { useEffect, useState } from "react";
import {
  getHistoryItemsByUser,
  deleteHistoryItem,
} from "../services/historyService.js";
import HistoryList from "../components/HistoryList.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function loadItems() {
    try {
      setItems(await getHistoryItemsByUser());
    } catch {
      setError("Could not load your history.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this analysis?")) return;

    setDeletingId(id);
    setError("");
    try {
      await deleteHistoryItem(id);
      await loadItems();
    } catch {
      setError("Could not delete the analysis.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section>
      <h1>History</h1>
      {loading && <Loader text="Loading history…" />}
      <ErrorMessage message={error} />
      {!loading && (
        <HistoryList
          items={items}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}
