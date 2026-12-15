const variants = {
  arxiv: 'dark:brightness-150',
  github: 'dark:invert',
  huggingface: 'scale-110',
} as const;

export function ResourceIcon({ name }: { name: keyof typeof variants }) {
  return (
    <img
      src={`./icons/${name}.svg`}
      alt=""
      width={16}
      height={16}
      className={`size-4 shrink-0 object-contain ${variants[name]}`}
    />
  );
}
