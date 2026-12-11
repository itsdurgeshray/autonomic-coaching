import { Icon, type IconProps } from '@/components/ui/Icon';

export type Lens = { icon: IconProps['name']; title: string; tag: string; body: string };

/** Body, mind and life as a cascade of cards; the last one is dark */
export function ThreeLenses({ items }: { items: Lens[] }) {
  return (
    <ul role="list" className="lenses">
      {items.map((l, i) => (
        <li key={l.title} className={`lens lens-${i + 1}`}>
          <span className="lens-ic">
            <Icon name={l.icon} className="pi" />
          </span>
          <span className="lens-t">
            {l.title} <span className="lens-tag">{l.tag}</span>
          </span>
          <span className="lens-b">{l.body}</span>
        </li>
      ))}
    </ul>
  );
}
