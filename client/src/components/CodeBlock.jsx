import React, { useState } from "react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeBlock = ({ language, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  return (
    <div className="my-4 rounded-lg overflow-hidden border border-gray-700">

      {/* Header */}
      <div className="flex justify-between items-center bg-[#111827] px-4 py-2">

        <span className="text-xs text-gray-400 uppercase">
          {language || "code"}
        </span>

        <button
          onClick={handleCopy}
          className="text-xs text-gray-300 hover:text-white"
        >
          {copied ? "Copied!" : "Copy code"}
        </button>

      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language || "text"}
        style={oneDark}
        PreTag="div"
        customStyle={{
          margin: 0,
          padding: "16px",
          background: "#080d1b",
          fontSize: "13px",
          lineHeight: "1.7",
          overflowX: "auto"
        }}
      >
        {code}
      </SyntaxHighlighter>

    </div>
  );
};

export default CodeBlock;