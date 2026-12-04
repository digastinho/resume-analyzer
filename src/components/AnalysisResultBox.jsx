export default function AnalysisResultBox({
  result,
  title,
  onTitleChange,
  onSave,
  saving,
  saved,
}) {
  if (!result) return null;

  return (
    <section>
      <h2>{result.analysisType}</h2>
      <div style={{ whiteSpace: "pre-wrap" }}>{result.analysis}</div>

      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          disabled={saving || saved}
        />
        <button type="button" onClick={onSave} disabled={saving || saved}>
          {saving ? "Saving…" : saved ? "Saved" : "Save"}
        </button>
      </div>
    </section>
  );
}
