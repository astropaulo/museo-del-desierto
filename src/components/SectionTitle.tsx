type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
};

export function SectionTitle({ eyebrow, title, text }: SectionTitleProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow ? (
        <p className="mb-4 text-xs uppercase tracking-[0.32em] text-ember">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-4xl leading-tight text-salt sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-base leading-8 text-salt/68 sm:text-lg">{text}</p> : null}
    </div>
  );
}
