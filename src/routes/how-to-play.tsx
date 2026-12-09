import { createFileRoute, Link } from "@tanstack/react-router";
import { DocPage, DocSection } from "#/components/game/DocPage";
import {
	ORBITS,
	ROUND_SIZE,
	ROUND_SIZE_SINCE,
	SECONDS_PER_PROMPT,
} from "#/game/engine";
import { TIERS } from "#/game/rarity";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/how-to-play")({
	head: () =>
		seo({
			title: "How to play",
			path: "/how-to-play",
			description: `How Stardrift works: ${ROUND_SIZE} prompts a night, ${SECONDS_PER_PROMPT} seconds each, and the rarer your answer, the higher your ship climbs. Rarity tiers, scoring, streaks and party mode explained.`,
		}),
	component: HowToPlay,
});

const pct = (share: number) => `${Math.round(share * 100)}%`;

const fiveRoundEnd = new Date(
	`${ROUND_SIZE_SINCE}T12:00:00Z`,
).toLocaleDateString("en-US", {
	month: "long",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

function HowToPlay() {
	return (
		<DocPage eyebrow="Guide" title="How to play Stardrift">
			<DocSection title="The basics">
				<ol>
					<li>
						<strong>Read the prompt.</strong> Each night has {ROUND_SIZE}{" "}
						prompts, such as “Name a chemical element” or “Name a country that
						borders France”. You have {SECONDS_PER_PROMPT} seconds for each one.
					</li>
					<li>
						<strong>Type any answer that fits.</strong> There’s no single right
						answer. Anything valid counts, small typos are forgiven, and if we
						don’t recognise an answer you can try again before the timer runs
						out.
					</li>
					<li>
						<strong>Climb on rare answers.</strong> Your answer is compared with
						everyone else’s. The fewer players who said the same thing, the
						rarer it is, and the further your ship climbs.
					</li>
				</ol>
				<p>
					Your altitudes add up over the night. At the end you’ll see how high
					you flew, which orbit you reached, and how rare each of your answers
					was.
				</p>
			</DocSection>

			<DocSection title="Rarity tiers">
				<p>
					Every accepted answer lands in one of five tiers, based on the share
					of players who gave the same answer to that prompt:
				</p>
				<ul>
					{TIERS.map((t, i) => {
						const next = TIERS[i + 1];
						const range =
							i === 0
								? `${pct(next.maxShare)} of players or more`
								: next
									? `${pct(next.maxShare)} to ${pct(t.maxShare)} of players`
									: `fewer than ${pct(t.maxShare)} of players`;
						return (
							<li key={t.id}>
								<strong style={{ color: t.color }}>{t.name}</strong>: {range},
								climbs {t.climbKm.toLocaleString("en-US")} km. {t.blurb}
							</li>
						);
					})}
				</ul>
				<p>
					If the timer runs out before you answer, that prompt adds nothing, so
					a quick common answer still beats no answer at all.
				</p>
			</DocSection>

			<DocSection title="Orbits">
				<p>
					Your total altitude for the night places you in an orbit, from the
					launchpad to the far edge of the sky:{" "}
					{ORBITS.map((o, i) => (i === ORBITS.length - 1 ? o : `${o}, `))}.
					Reaching the outermost orbits takes a night of mostly Pulsar and
					Supernova answers.
				</p>
			</DocSection>

			<DocSection title="Strategy tips">
				<ul>
					<li>
						<strong>Skip the first thing you think of.</strong> If it came to
						you instantly, it probably came to everyone else too.
					</li>
					<li>
						<strong>Go specific.</strong> “A fruit” gets you apples and bananas
						from most people. A durian or a loquat is far rarer and just as
						valid.
					</li>
					<li>
						<strong>Watch the clock.</strong> {SECONDS_PER_PROMPT} seconds is
						enough to think twice, but not three times. A Stardust answer is
						better than a timeout.
					</li>
					<li>
						<strong>Rarity moves during the night.</strong> Answers are counted
						as players fly, so an answer’s tier can shift as more people play
						the same prompts.
					</li>
				</ul>
			</DocSection>

			<DocSection title="Streaks and your flight log">
				<p>
					Fly the nightly prompts on consecutive days to build a streak. Your{" "}
					<Link to="/stats">flight log</Link> shows your current and best
					streaks, along with past altitudes. Progress is saved on your device
					as a guest; <Link to="/account">sign in</Link> to keep it across
					devices and appear on the daily leaderboard.
				</p>
				<p>
					Missed a night? Every past night is in the{" "}
					<Link to="/archive">archive</Link>. Nights before {fiveRoundEnd} had
					five prompts instead of {ROUND_SIZE}, and stay that way.
				</p>
			</DocSection>

			<DocSection title="Unlimited and party modes">
				<p>
					<strong>
						<Link to="/unlimited">Unlimited</Link>
					</strong>{" "}
					gives you a fresh set of random prompts every round, as many times as
					you like. It’s good practice, and it doesn’t affect your streak.
				</p>
				<p>
					<strong>
						<Link to="/party">Party</Link>
					</strong>{" "}
					lets you play live with friends. The host signs in, starts a party and
					shares a short code; anyone can join with the code, no account needed.
					Everyone answers the same prompts at the same time. If two players
					give the same answer, they split that climb, so in a party you’re
					trying to out-think your friends as well as the world.
				</p>
			</DocSection>

			<DocSection title="Frequently asked questions">
				<p>
					<strong>When do new prompts arrive?</strong> A new night starts at
					midnight in your own time zone, so everyone gets the same prompts on
					the same calendar day.
				</p>
				<p>
					<strong>Can I replay a night?</strong> Each nightly flight counts
					once. You can play any past night from the archive, and Unlimited as
					often as you like.
				</p>
				<p>
					<strong>Why wasn’t my answer accepted?</strong> It may not fit the
					prompt, or it may be spelled in a way we couldn’t match. Try another
					spelling or another answer while the timer is still running.
				</p>
				<p>
					<strong>Is it free?</strong> Yes, completely, with no limits. A small
					ad appears after each flight; <Link to="/support">supporters</Link>{" "}
					play ad-free.
				</p>
			</DocSection>
		</DocPage>
	);
}
