import 'katex/dist/katex.min.css';

export function Equation({ markup }: { markup: string }) {
  return <div className="equation" dangerouslySetInnerHTML={{ __html: markup }} />;
}
