/** Tells visitors that the property and its contact details are fictional. */
export function DemoNotice({ text }: { text: string }) {
  return (
    <p role="note" className="border-t border-line bg-surface px-5 py-4 text-center text-sm text-ink">
      {text}
    </p>
  );
}
