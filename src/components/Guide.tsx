import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import guide from "../data/DARANIYA_Engine1_Clustering_Guide.md?raw";

type Props = {
  onOpenDashboard: () => void;
};

const preparedGuide = guide
  .replaceAll("  |  ", " · ")
  .replace(
    "https://cursor.com/canvas/store-78fb1975-400e-403b-9bdf-a16a90277bc9/c992cdbd-95ce-433b-a70c-38d040cc7d38",
    "#dashboard",
  );

export function Guide({ onOpenDashboard }: Props) {
  const components: Components = {
    a: ({ href, children }) => {
      const internal = href === "#dashboard" || href?.includes("daraniya-docs");
      return (
        <a
          href={internal ? "#dashboard" : href}
          target={internal ? undefined : "_blank"}
          rel={internal ? undefined : "noreferrer"}
          onClick={(event) => {
            if (!internal) return;
            event.preventDefault();
            onOpenDashboard();
          }}
        >
          {children}
        </a>
      );
    },
    table: ({ children }) => (
      <div className="overflow-x-auto">
        <table>{children}</table>
      </div>
    ),
  };

  return (
    <article className="guide-prose mx-auto max-w-[860px]">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {preparedGuide}
      </ReactMarkdown>
    </article>
  );
}
