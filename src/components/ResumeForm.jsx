import AnalysisTypeSelect from "./AnalysisTypeSelect.jsx";

export default function ResumeForm({
  resumeText,
  onResumeTextChange,
  analysisType,
  onAnalysisTypeChange,
  onSubmit,
  loading,
}) {
  return (
    <form onSubmit={onSubmit}>
      <AnalysisTypeSelect
        value={analysisType}
        onChange={onAnalysisTypeChange}
        disabled={loading}
      />
      <div>
        <label htmlFor="resumeText">Resume text</label>
        <textarea
          id="resumeText"
          rows={12}
          value={resumeText}
          onChange={(e) => onResumeTextChange(e.target.value)}
          placeholder="Paste a fictional resume here"
          style={{ width: "100%" }}
        />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? "Analyzing…" : "Send"}
      </button>
    </form>
  );
}
