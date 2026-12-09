import ReactMarkdown from "react-markdown";

export default function MarkdownText({ children }) {
  return (
    <div className="markdown">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
