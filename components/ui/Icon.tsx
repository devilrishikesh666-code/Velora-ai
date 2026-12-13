export type IconName = "spark"|"mic"|"send"|"copy"|"check"|"arrow"|"shield"|"brain"|"voice"|"code"|"pen"|"star"|"menu"|"close"|"plus"|"trash"|"volume"|"logo";
const PATHS: Record<IconName, string> = {
  spark: "M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z",
  mic: "M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3",
  send: "M4 12L20 4l-4.5 16-3.2-6.3L4 12zM12.3 13.7L20 4",
  copy: "M9 9h10v11H9zM5 15H4V4h11v1",
  check: "M4 12.5l5 5L20 6.5",
  arrow: "M4 12h15M13 5l7 7-7 7",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM9 12l2 2 4-4",
  brain: "M9 4a3 3 0 00-3 3 3.5 3.5 0 00-1 6.8A3.5 3.5 0 008 20a3 3 0 004-2.8V7A3 3 0 009 4zM15 4a3 3 0 013 3 3.5 3.5 0 011 6.8A3.5 3.5 0 0116 20a3 3 0 01-4-2.8V7a3 3 0 013-3z",
  voice: "M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  pen: "M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19l-4 1z",
  star: "M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8L12 3z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  volume: "M4 10v4h4l6 5V5l-6 5H4zM17 9a4 4 0 010 6",
  logo: "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2z",
};
export default function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
