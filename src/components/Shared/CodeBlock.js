import React, { useState } from 'react';
import './CodeBlock.css';

export default function CodeBlock({ code, language = 'jsx', title }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="code-block">
      <div className="code-block__header">
        <div className="code-block__dots">
          <span className="code-block__dot code-block__dot--red" />
          <span className="code-block__dot code-block__dot--yellow" />
          <span className="code-block__dot code-block__dot--green" />
        </div>
        {title && <span className="code-block__title">{title}</span>}
        <button className="code-block__copy" onClick={handleCopy}>
          {copied ? '✓ Copied' : '⎘ Copy'}
        </button>
      </div>
      <pre className="code-block__pre">
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );
}
