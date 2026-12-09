import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getHistoryItemById,
  updateHistoryItem,
} from "../services/historyService.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import MarkdownText from "../components/MarkdownText.jsx";

export default function HistoryDetailsPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setUnavailable(false);
      try {
        const data = await getHistoryItemById(id);
        if (!active) return;
        if (!data) {
          setUnavailable(true);
        } else {
          setItem(data);
          setTitle(data.title);
        }
      } catch {
        if (active) setUnavailable(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;

    setSaving(true);
    setError("");
    setMessage("");
    try {
      await updateHistoryItem(id, title);
      const updated = await getHistoryItemById(id);
      setItem(updated);
      setTitle(updated.title);
      setMessage("Title updated.");
    } catch (err) {
      setError(err.message || "Could not update the title.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loader text="Loading analysis…" />;

  if (unavailable) {
    return (
      <section>
        <h1>Record unavailable</h1>
        <p>This analysis does not exist or you cannot access it.</p>
        <Link to="/history">Back to history</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/history">Back to history</Link>
      <h1>{item.title}</h1>
      <p>
        {item.analysisType} · {item.createdAt?.toDate().toLocaleString()}
      </p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={saving}
        />
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : "Save title"}
        </button>
      </form>
      <ErrorMessage message={error} />
      {message && <p role="status">{message}</p>}

      <h2>Resume</h2>
      <div style={{ whiteSpace: "pre-wrap" }}>{item.resumeText}</div>

      <h2>Analysis</h2>
      <MarkdownText>{item.analysis}</MarkdownText>
    </section>
  );
}
