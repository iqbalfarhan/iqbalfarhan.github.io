import useData from '@/hooks/use-data';
import { Contrast } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const SummarySection = () => {
	const summary = useData.resume();
	return (
		<Card>
			<CardHeader>
				<CardTitle icon={Contrast}>Ringkasan</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				{summary.map((s) => (
					<p key={s}>{s}</p>
				))}
			</CardContent>
		</Card>
	);
};

export default SummarySection;
