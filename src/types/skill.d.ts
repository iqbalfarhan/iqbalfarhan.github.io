export type SkillLevel =
	| 'beginner'
	| 'good'
	| 'skillfull'
	| 'experienced'
	| 'expert';

export type Skill = {
	name: string;
	level: SkillLevel;
};
