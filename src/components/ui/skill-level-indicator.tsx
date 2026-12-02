import { cn } from '@/lib/utils';
import type { Skill } from '@/types/skill';
import type { FC } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip';

type Props = {
	level: Skill['level'];
	className?: string;
};

const levels: { key: Skill['level']; label: string; value: number }[] = [
	{ key: 'beginner', label: 'Pemula', value: 1 },
	{ key: 'good', label: 'Baik', value: 2 },
	{ key: 'skillfull', label: 'Mahir', value: 3 },
	{ key: 'experienced', label: 'Berpengalaman', value: 4 },
	{ key: 'expert', label: 'Ahli', value: 5 },
];

export const indicator: Record<Skill['level'], number> = Object.fromEntries(
	levels.map((item) => [item.key, item.value]),
) as Record<Skill['level'], number>;

const SkillLevelIndicator: FC<Props> = ({ level = 'expert', className }) => {
	const selected = indicator[level];

	return (
		<div className={cn('flex gap-1 h-2', className)}>
			{levels.map((item, index) => {
				const active = index < selected;
				return (
					<Tooltip key={item.key}>
						<TooltipTrigger asChild>
							<div
								className={cn(
									'flex-1 h-2 bg-primary/20 rounded-full',
									active && 'bg-primary',
								)}
							/>
						</TooltipTrigger>
						<TooltipContent>{item.label}</TooltipContent>
					</Tooltip>
				);
			})}
		</div>
	);
};

export default SkillLevelIndicator;
