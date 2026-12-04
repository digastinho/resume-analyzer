import { useState } from "react";
import { askDeepSeek } from "../services/deepseekService.js";
import { addHistoryItem } from "../services/historyService.js";
import ResumeForm from "../components/ResumeForm.jsx";
import AnalysisResultBox from "../components/AnalysisResultBox.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function AnalyzeResumePage() {
  const [resumeText, setResumeText] = useState("");
  const [analysisType, setAnalysisType] = useState("Resume Review");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  async function handleAnalyze(event) {
    event.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");
    setResult(null);
    setSaved(false);
    setSaveError("");

    const input = { resumeText: resumeText.trim(), analysisType };

    try {
      const analysis = await askDeepSeek(input.resumeText, input.analysisType);
      setResult({ ...input, analysis });
      setTitle(input.analysisType);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Network error. Check your connection and try again."
          : err.message,
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!result || saving || saved) return;

    setSaving(true);
    setSaveError("");
    try {
      await addHistoryItem({ ...result, title });
      setSaved(true);
    } catch (err) {
      setSaveError(err.message || "Could not save the analysis.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h1>Analyze Resume</h1>
      <ResumeForm
        resumeText={resumeText}
        onResumeTextChange={setResumeText}
        analysisType={analysisType}
        onAnalysisTypeChange={setAnalysisType}
        onSubmit={handleAnalyze}
        loading={loading}
      />
      {loading && <Loader text="Analyzing…" />}
      <ErrorMessage message={error} />
      <AnalysisResultBox
        result={result}
        title={title}
        onTitleChange={setTitle}
        onSave={handleSave}
        saving={saving}
        saved={saved}
      />
      <ErrorMessage message={saveError} />
    </section>
  );
}
