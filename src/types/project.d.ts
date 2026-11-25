export type Project = {
	id: number;
	title: string;
	type: 'web' | 'android' | 'api' | 'design';
	slug: string;
	thumbnail?: string;
	client?: string;
	link?: string;
	desctiption: string[];
};
