/** Small stroke icons (24px grid), drawn for this site. */
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const S = ({ children, size = 18 }: { children: React.ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...P}>{children}</svg>
);
export const IconHome = () => <S><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" /></S>;
export const IconTimer = () => <S><circle cx="12" cy="13" r="7.5" /><path d="M12 9.5V13l2.5 1.8M9.5 2.8h5" /></S>;
export const IconBook = () => <S><path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h10.5M9 8.5h6" /></S>;
export const IconText = () => <S><path d="M5 6h14M5 10.5h14M5 15h9M5 19.5h6" /></S>;
export const IconCalc = () => <S><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M8.5 7.5h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" /></S>;
export const IconChart = () => <S><path d="M4 20h16" /><rect x="5.5" y="12" width="3" height="5.5" rx="1" /><rect x="10.5" y="7" width="3" height="10.5" rx="1" /><rect x="15.5" y="9.5" width="3" height="8" rx="1" /></S>;
export const IconSun = () => <S><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></S>;
export const IconMoon = () => <S><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z" /></S>;
export const IconMenu = () => <S><path d="M4 7h16M4 12h16M4 17h16" /></S>;
export const IconBack = () => <S size={16}><path d="M15 5 8 12l7 7" /></S>;
export const IconNext = () => <S size={16}><path d="M9 5l7 7-7 7" /></S>;
export const IconCheck = () => <S size={16}><path d="M5 12.5l4.5 4.5L19 7.5" /></S>;
export const IconArrow = ({ size = 16 }: { size?: number }) => <S size={size}><path d="M7 17 17 7M9 7h8v8" /></S>;
export const IconCalendar = ({ size = 16 }: { size?: number }) => <S size={size}><rect x="4" y="5" width="16" height="15" rx="2.5" /><path d="M8 3v4M16 3v4M4 10h16" /></S>;
export const IconClock = ({ size = 16 }: { size?: number }) => <S size={size}><circle cx="12" cy="12" r="8" /><path d="M12 8v4l2.5 1.5" /></S>;
export const IconList = ({ size = 16 }: { size?: number }) => <S size={size}><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" /></S>;
export const IconGrid = () => <S><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><path d="M13 16.5h7M16.5 13v7" /></S>;
export const IconSpark = () => <S><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></S>;
