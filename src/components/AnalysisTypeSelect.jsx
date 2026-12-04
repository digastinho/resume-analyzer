const options = [
  "Resume Review",
  "Strengths and Weaknesses",
  "Interview Preparation",
];

export default function AnalysisTypeSelect({ value, onChange, disabled }) {
  return (
    <div>
      <label htmlFor="analysisType">Analysis type</label>
      <select
        id="analysisType"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
