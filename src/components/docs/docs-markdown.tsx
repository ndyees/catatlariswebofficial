import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface DocsMarkdownProps {
  content: string;
}

export function DocsMarkdown({ content }: DocsMarkdownProps) {
  return (
    <div className="text-[0.95rem] leading-relaxed text-[#32190E]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h2 className="mt-8 mb-3 border-b border-[#E9DED1] pb-2 font-[family-name:var(--font-plus-jakarta-sans)] text-xl font-bold text-[#542A18]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-2 font-[family-name:var(--font-plus-jakarta-sans)] text-base font-bold text-[#542A18]">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-4 leading-relaxed text-[#4A3A31]">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mb-4 flex list-disc flex-col gap-2 pl-5 text-[#4A3A31]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-4 flex list-decimal flex-col gap-2 pl-5 text-[#4A3A31]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold text-[#542A18]">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-5 rounded-r-xl border-l-4 border-[#C77A36] bg-[#FFF0D8]/60 px-4 py-3 text-sm text-[#542A18] [&>p]:mb-0">
              {children}
            </blockquote>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className?.includes("language-"));
            if (isBlock) {
              return (
                <code className="block overflow-x-auto font-mono text-xs leading-relaxed text-[#542A18]">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded-md bg-[#FFF0D8] px-1.5 py-0.5 font-mono text-[0.85em] text-[#542A18]">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-4">
              {children}
            </pre>
          ),
          a: ({ href, children }) => {
            if (href && href.startsWith("/")) {
              return (
                <Link
                  href={href}
                  className="font-medium text-[#87451F] underline underline-offset-4 hover:text-[#542A18]"
                >
                  {children}
                </Link>
              );
            }
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#87451F] underline underline-offset-4 hover:text-[#542A18]"
              >
                {children}
              </a>
            );
          },
          table: ({ children }) => (
            <div className="my-5 overflow-x-auto rounded-xl border border-[#E9DED1]">
              <table className="w-full border-collapse text-left text-sm">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-[#E9DED1] bg-[#FFF0D8]/60 px-4 py-2.5 font-semibold text-[#542A18]">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-[#E9DED1]/70 px-4 py-2.5 text-[#4A3A31]">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
