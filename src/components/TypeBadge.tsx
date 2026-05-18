import type { Personality } from '../types';

interface Props {
  personality: Personality;
}

export default function TypeBadge({ personality }: Props) {
  return (
    <div className="text-center mt-4">
      <span className="text-4xl">{personality.emoji}</span>
      <h1 className="text-2xl font-bold text-cocoa mt-1">{personality.name}</h1>
      <p className="text-rose text-sm mt-1">"{personality.tagline}"</p>
    </div>
  );
}
