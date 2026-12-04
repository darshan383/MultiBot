import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

const MarkdownMessage = ({ content }) => {
  return (
    <div className="text-sm leading-7 break-words">

     <ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={{
    h1: ({ children }) => (
      <h1 className="text-2xl font-bold">
        {children}
      </h1>
    ),

    // Keep your other components here:
    // h2, h3, p, ul, ol, li, strong, a, table...

    code: ({ className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || "");

      const code = String(children).replace(/\n$/, "");

      const isBlock =
        Boolean(match) || code.includes("\n");

      if (isBlock) {
        return (
          <CodeBlock
            language={match?.[1]}
            code={code}
          />
        );
      }

      return (
        <code
          className="bg-gray-700 px-1.5 py-0.5 rounded text-green-300"
          {...props}
        >
          {children}
        </code>
      );
    },

    pre: ({ children }) => <>{children}</>
  }}
>
  {content || ""}
</ReactMarkdown>

    </div>
  );
};

export default MarkdownMessage;