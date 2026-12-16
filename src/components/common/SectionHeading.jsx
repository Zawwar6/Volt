import Reveal from './Reveal.jsx';
export default function SectionHeading({ title, text, center = false }) {
  return (
    <Reveal className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="text-3xl sm:text-5xl font-bold leading-[1.05]">{title}</h2>
      {text && <p className="mt-5 text-mute leading-relaxed">{text}</p>}
    </Reveal>
  );
}
