import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Panel, Shell } from "#/components/game/Shell";
import {
	addDays,
	dayNumber,
	EPOCH,
	formatNight,
	isDateKey,
	latestClosedDate,
} from "#/game/engine";
import { formatShare, TIERS, tierForShare } from "#/game/rarity";
import { getNightRecap, type PromptRecap } from "#/game/recap";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/night/$date")({
	beforeLoad: ({ params }) => {
		if (!isDateKey(params.date) || params.date < EPOCH) throw notFound();
	},
	loader: async ({ params }) => {
		const recap = await getNightRecap({ data: { date: params.date } });
		if (!recap || recap.prompts.length === 0) throw notFound();
		return recap;
	},
	head: ({ params, loaderData }) =>
		seo({
			title: `Night #${dayNumber(params.date)} recap, ${formatNight(params.date)}`,
			path: `/night/${params.date}`,
			description: loaderData
				? `Stardrift night #${dayNumber(params.date)}: ${loaderData.prompts
						.slice(0, 3)
						.map((p) => p.text)
						.join(
							"; ",
						)}… The most common answers, the rarest, and the ones nobody found.`
				: undefined,
		}),
	component: NightRecapPage,
	notFoundComponent: () => (
		<Shell>
			<Panel className="text-center">
				<h1 className="font-display text-3xl text-[var(--sd-ink)]">
					No recap for that night yet
				</h1>
				<p className="mt-3 text-[var(--sd-dim)]">
					A night’s answers are revealed once it has ended everywhere in the
					world.
				</p>
				<Link to="/archive" className="sd-btn sd-btn--primary mt-6 inline-flex">
					Back to the archive
				</Link>
			</Panel>
		</Shell>
	),
});

function NightRecapPage() {
	const recap = Route.useLoaderData();
	const night = dayNumber(recap.date);
	const prev = addDays(recap.date, -1);
	const next = addDays(recap.date, 1);
	const totalPlayers = Math.max(...recap.prompts.map((p) => p.players), 0);

	return (
		<Shell>
			<p className="text-xs uppercase tracking-[0.3em] text-[var(--sd-gold)]">
				Night recap
			</p>
			<h1 className="font-display mt-2 text-4xl text-[var(--sd-ink)]">
				Night #{night}: {formatNight(recap.date)}
			</h1>
			<div className="mt-4 grid gap-3 text-[var(--sd-dim)]">
				<p>
					These were the {recap.prompts.length} prompts for Stardrift night #
					{night}. In Stardrift, any answer that fits is accepted, and the fewer
					players who give the same answer, the higher your ship climbs. Below
					is what players actually said: the answers almost everyone reached
					for, the rare ones that sent ships into deep space, and valid answers
					nobody has found yet.
				</p>
				<p>
					{recap.finishers > 0
						? `${recap.finishers.toLocaleString("en-US")} ${recap.finishers === 1 ? "player" : "players"} finished this night’s flight. `
						: ""}
					Shares count every player who has answered each prompt, including
					later plays from the archive, Unlimited and parties, so they can shift
					a little over time.
				</p>
				<p className="text-sm">
					<strong className="text-[var(--sd-ink)]">Spoilers ahead.</strong>{" "}
					Haven’t flown this night yet?{" "}
					<Link
						to="/archive/$date"
						params={{ date: recap.date }}
						className="text-[var(--sd-gold)] underline"
					>
						Play night #{night} first
					</Link>
					.
				</p>
			</div>

			<ol className="mt-8 grid gap-5">
				{recap.prompts.map((p, i) => (
					<li key={p.id}>
						<PromptCard prompt={p} position={i + 1} />
					</li>
				))}
			</ol>

			{totalPlayers > 0 && <TierLegend />}

			<nav
				aria-label="Other nights"
				className="mt-10 flex flex-wrap items-center justify-between gap-3"
			>
				{prev >= EPOCH ? (
					<Link to="/night/$date" params={{ date: prev }} className="sd-btn">
						← Night #{dayNumber(prev)}
					</Link>
				) : (
					<span />
				)}
				<Link to="/archive" className="sd-btn">
					All nights
				</Link>
				{next <= latestClosedDate() ? (
					<Link to="/night/$date" params={{ date: next }} className="sd-btn">
						Night #{dayNumber(next)} →
					</Link>
				) : (
					<span />
				)}
			</nav>
		</Shell>
	);
}

function PromptCard({
	prompt: p,
	position,
}: {
	prompt: PromptRecap;
	position: number;
}) {
	const top = p.common[0];
	return (
		<Panel>
			<p className="text-xs uppercase tracking-[0.2em] text-[var(--sd-mute)]">
				Prompt {position} · {p.category}
			</p>
			<h2 className="font-display mt-1 text-2xl text-[var(--sd-ink)]">
				{p.text}
			</h2>
			<p className="mt-2 text-[var(--sd-dim)]">{summary(p, top)}</p>

			<div className="mt-4 grid gap-5 sm:grid-cols-2">
				{p.common.length > 0 && (
					<AnswerList title="Most common" answers={p.common} />
				)}
				{p.rarest.length > 0 && (
					<AnswerList title="Rarest given" answers={p.rarest} />
				)}
			</div>

			{p.unclaimed.length > 0 && (
				<p className="mt-4 text-sm text-[var(--sd-dim)]">
					<span className="text-[var(--sd-ink)]">Nobody has said yet:</span>{" "}
					{p.unclaimed.join(", ")}.
				</p>
			)}

			<TierBar tiers={p.tiers} players={p.players} />
		</Panel>
	);
}

function summary(
	p: PromptRecap,
	top: PromptRecap["common"][number] | undefined,
) {
	const accepted = `The game accepts ${p.acceptedCount.toLocaleString("en-US")} different answers to this prompt`;
	if (p.players === 0 || !top)
		return `${accepted}. Nobody has answered it yet.`;
	return `${accepted}, and ${p.players.toLocaleString("en-US")} ${p.players === 1 ? "player has" : "players have"} given ${p.givenCount.toLocaleString("en-US")} of them so far. “${top.answer}” was the most popular pick at about ${formatShare(top.share)}.`;
}

function AnswerList({
	title,
	answers,
}: {
	title: string;
	answers: PromptRecap["common"];
}) {
	return (
		<div>
			<h3 className="text-sm font-semibold text-[var(--sd-ink)]">{title}</h3>
			<ul className="mt-2 grid gap-1.5">
				{answers.map((a) => {
					const shown = tierForShare(a.share);
					return (
						<li
							key={a.answer}
							className="flex items-baseline justify-between gap-3 text-[var(--sd-dim)]"
						>
							<span className="text-[var(--sd-ink)]">{a.answer}</span>
							<span className="text-xs" style={{ color: shown.color }}>
								{shown.name} · {formatShare(a.share)}
							</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

function TierBar({
	tiers,
	players,
}: {
	tiers: PromptRecap["tiers"];
	players: number;
}) {
	if (players === 0) return null;
	const parts = TIERS.map((t) => ({ tier: t, n: tiers[t.id] ?? 0 })).filter(
		(x) => x.n > 0,
	);
	const label = parts
		.map((x) => `${x.tier.name} ${Math.round((x.n / players) * 100)}%`)
		.join(", ");
	return (
		<div className="mt-4">
			<div
				role="img"
				aria-label={`Answers by rarity tier: ${label}`}
				className="flex h-2 overflow-hidden rounded-full bg-white/5"
			>
				{parts.map((x) => (
					<span
						key={x.tier.id}
						style={{
							width: `${(x.n / players) * 100}%`,
							background: x.tier.color,
						}}
					/>
				))}
			</div>
			<p className="mt-1.5 text-xs text-[var(--sd-mute)]">{label}</p>
		</div>
	);
}

function TierLegend() {
	return (
		<Panel className="mt-8">
			<h2 className="font-display text-xl text-[var(--sd-ink)]">
				How rarity works
			</h2>
			<ul className="mt-3 grid gap-1.5 text-sm text-[var(--sd-dim)]">
				{TIERS.map((t) => (
					<li key={t.id}>
						<span style={{ color: t.color }}>{t.name}</span> climbs{" "}
						{t.climbKm.toLocaleString("en-US")} km. {t.blurb}
					</li>
				))}
			</ul>
			<p className="mt-3 text-sm text-[var(--sd-dim)]">
				More in the{" "}
				<Link to="/how-to-play" className="text-[var(--sd-gold)] underline">
					how to play guide
				</Link>
				.
			</p>
		</Panel>
	);
}
