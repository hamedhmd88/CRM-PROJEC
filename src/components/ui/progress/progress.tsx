export function Progress({ value, label }: { value?: number; label: string }) {
  return (
    <progress
      className="ui-progress"
      max={100}
      value={value}
      aria-label={label}
    />
  );
}
