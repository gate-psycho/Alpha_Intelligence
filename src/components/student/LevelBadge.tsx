
'use client';

import { cn } from '@/lib/utils';

interface LevelBadgeProps {
  level: number;
  className?: string;
}

const IronBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4 6V12C4 16.97 7.58 21.5 12 22.5C16.42 21.5 20 16.97 20 12V6L12 2Z" fill="#A1A1AA" stroke="#71717A" strokeWidth="1.5"/>
    </svg>
);

const BronzeBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.92,8.69,12,3,3.08,8.69,3.08,16.5,12,22.19,20.92,16.5Z" fill="#D97706" stroke="#9A3412" strokeWidth="1.5"/>
        <path d="M12 3L12 22" stroke="#FEF3C7" strokeOpacity="0.5"/>
    </svg>
);

const SilverBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.16L13.88 7.34L19.5 8.12L15.25 12.04L16.24 17.84L12 15.09L7.76 17.84L8.75 12.04L4.5 8.12L10.12 7.34L12 2.16Z" fill="#D4D4D8" stroke="#A1A1AA" strokeWidth="1.5"/>
        <path d="M12 2.16L13.88 7.34L19.5 8.12L15.25 12.04L16.24 17.84L12 15.09L7.76 17.84L8.75 12.04L4.5 8.12L10.12 7.34L12 2.16Z" stroke="#E5E7EB" strokeOpacity="0.5"/>
    </svg>
);

const GoldBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1.5"/>
    </svg>
);

const PlatinumBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1.67L15.5 5.17L21.83 5.17L21.83 11.5L18.33 15L21.83 18.5L21.83 22.33L15.5 22.33L12 18.83L8.5 22.33L2.17 22.33L2.17 18.5L5.67 15L2.17 11.5L2.17 5.17L8.5 5.17L12 1.67Z" fill="#6EE7B7" stroke="#10B981" strokeWidth="1.5"/>
    </svg>
);

const DiamondBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 3H18L21 9L12 22L3 9L6 3Z" fill="#93C5FD" stroke="#3B82F6" strokeWidth="1.5"/>
        <path d="M3 9H21" stroke="#DBEAFE" strokeWidth="1"/>
        <path d="M12 22L6 3" stroke="#DBEAFE" strokeWidth="1"/>
        <path d="M12 22L18 3" stroke="#DBEAFE" strokeWidth="1"/>
    </svg>
);

const EmeraldBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12,2.3L21,6V18L12,21.7L3,18V6L12,2.3Z" stroke="#34D399" stroke-width="1.5" fill="#A7F3D0"/>
        <path d="M12,2.3L3,6L12,9.7L21,6L12,2.3Z" stroke="#10B981" stroke-width="1.5" fill="#6EE7B7"/>
        <path d="M3,18V6" stroke="#34D399" stroke-width="1.5"/>
        <path d="M21,18V6" stroke="#34D399" stroke-width="1.5"/>
        <path d="M12,21.7V9.7" stroke="#10B981" stroke-width="1.5"/>
    </svg>
);

const RadiantBadge = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L9 9L2 9L7.5 14.5L5 22L12 17L19 22L16.5 14.5L22 9L15 9L12 2Z" fill="#F87171" stroke="#DC2626" strokeWidth="1.5"/>
        <path d="M12 2L9 9L2 9L7.5 14.5L5 22L12 17L19 22L16.5 14.5L22 9L15 9L12 2Z" stroke="#FCA5A5" strokeOpacity="0.8"/>
    </svg>
);

const getBadgeForLevel = (level: number) => {
  if (level <= 1) {
    return { Icon: IronBadge, color: 'text-slate-500', name: 'Iron' };
  } else if (level <= 3) {
    return { Icon: BronzeBadge, color: 'text-amber-700', name: 'Bronze' };
  } else if (level <= 5) {
    return { Icon: SilverBadge, color: 'text-slate-400', name: 'Silver' };
  } else if (level <= 7) {
    return { Icon: GoldBadge, color: 'text-yellow-500', name: 'Gold' };
  } else if (level <= 9) {
    return { Icon: PlatinumBadge, color: 'text-teal-400', name: 'Platinum' };
  } else if (level <= 12) {
    return { Icon: DiamondBadge, color: 'text-blue-400', name: 'Diamond' };
  } else if (level <= 15) {
    return { Icon: EmeraldBadge, color: 'text-emerald-500', name: 'Emerald' };
  } else {
    return { Icon: RadiantBadge, color: 'text-red-500', name: 'Radiant' };
  }
};

export function LevelBadge({ level, className }: LevelBadgeProps) {
  const { Icon, color, name } = getBadgeForLevel(level);

  return (
    <div className={cn("flex items-center gap-2 group", className)}>
        <div className="w-8 h-8 flex items-center justify-center transition-all group-hover:scale-110">
            <Icon />
        </div>
        <div className="flex flex-col">
            <span className={cn("font-bold text-lg", color)}>Level {level}</span>
            <span className="text-xs text-muted-foreground -mt-1">{name}</span>
        </div>
    </div>
  );
}
