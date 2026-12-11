export default function Icon({ name, size = 16 }: { name: string; size?: number }) {
  return <i aria-hidden="true" className={`ph ph-${name}`} style={{ fontSize: size, lineHeight: 1 }} />;
}
