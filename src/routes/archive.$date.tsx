import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CenteredLoading, DailyGame } from "#/components/game/DailyGame";
import { Panel, Shell, useToday } from "#/components/game/Shell";
import { dayNumber, EPOCH, formatNight, isDateKey } from "#/game/engine";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/archive/$date")({
	beforeLoad: ({ params }) => {
		if (!isDateKey(params.date) || params.date < EPOCH) throw notFound();
	},
	head: ({ params }) =>
		seo({
			title: `Night #${dayNumber(params.date)}, ${formatNight(params.date)}`,
			path: `/archive/${params.date}`,
			description: `Play Stardrift night #${dayNumber(params.date)} from ${formatNight(params.date)}: a night of prompts where the rarest answers fly highest.`,
			// the game shell itself; /night/$date is the indexable write-up
			noindex: true,
		}),
	component: ArchiveDay,
	notFoundComponent: () => (
		<Shell>
			<Panel className="text-center">
				<h1 className="font-display text-3xl text-[var(--sd-ink)]">
					No flight on that date
				</h1>
				<Link to="/archive" className="sd-btn sd-btn--primary mt-6 inline-flex">
					Back to the archive
				</Link>
			</Panel>
		</Shell>
	),
});

function ArchiveDay() {
	const { date } = Route.useParams();
	const today = useToday();
	return (
		<Shell immersive>
			{today ? <DailyGame dateKey={date} today={today} /> : <CenteredLoading />}
		</Shell>
	);
}
