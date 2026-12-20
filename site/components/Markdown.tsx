import { marked } from "marked";

// Affiche un texte Markdown repris d'une fiche, sans le modifier.
// Les identifiants de fiche (SRC-0123) deviennent des liens vers la liste des sources.
export default function Markdown({ md }: { md: string }) {
  const html = (marked.parse(md, { async: false }) as string).replace(
    /(?<![\w#/-])(SRC-\d{4})(?![\w-])/g,
    '<a class="src" href="/sources/#$1">$1</a>',
  );
  return <div className="md" dangerouslySetInnerHTML={{ __html: html }} />;
}
