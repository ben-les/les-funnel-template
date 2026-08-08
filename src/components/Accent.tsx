// Renders text from the settings file, turning *words in asterisks* into
// italic terracotta serif — the signature accent style of the brand.
// Example config value:  "Building your *signature talk.*"
export default function Accent({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} className="font-serif italic text-accent">
            {part}
          </em>
        ) : (
          part
        )
      )}
    </>
  );
}
