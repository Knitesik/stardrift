import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactEmail, DocPage, DocSection } from "#/components/game/DocPage";
import { EPOCH, ROUND_SIZE, SECONDS_PER_PROMPT } from "#/game/engine";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/about")({
	head: () =>
		seo({
			title: "About",
			path: "/about",
			description:
				"What Stardrift is, why it rewards rare answers instead of right ones, and who makes it.",
		}),
	component: About,
});

const launched = new Date(`${EPOCH}T12:00:00Z`).toLocaleDateString("en-US", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});

function About() {
	return (
		<DocPage eyebrow="About" title="About Stardrift">
			<DocSection title="A word game where common answers lose">
				<p>
					Most quiz games ask for the right answer. Stardrift asks for{" "}
					<strong>any</strong> answer that fits, then rewards you for thinking
					of one that other players didn’t. “Name a chemical element” has a
					hundred-odd valid answers. Oxygen and gold come up again and again;
					ytterbium almost never does. In Stardrift, ytterbium is the one that
					sends your ship into the stars.
				</p>
				<p>
					Every night there’s a new set of {ROUND_SIZE} prompts, the same for
					everyone in the world. You get {SECONDS_PER_PROMPT} seconds for each.
					When you answer, your answer is counted alongside every other
					player’s, and the share of people who said the same thing decides how
					far your ship climbs. A whole night takes about five minutes.
				</p>
			</DocSection>

			<DocSection title="Why rare answers?">
				<p>
					Rewarding rarity changes how you think. Instead of racing for the
					first answer that comes to mind, you start asking what everyone else
					will say, and then stepping around it. It turns general knowledge into
					a guessing game about other people, and it means there’s no single
					“correct” way to have a great night: two players can both reach deep
					space with completely different answers.
				</p>
				<p>
					It also makes the game fair across skill levels. You don’t need to
					know everything, only one thing that most people won’t think of.
				</p>
			</DocSection>

			<DocSection title="Ways to play">
				<ul>
					<li>
						<strong>
							<Link to="/daily">Tonight’s flight</Link>.
						</strong>{" "}
						The daily set of prompts, shared by every player. Keep a streak by
						flying every night.
					</li>
					<li>
						<strong>
							<Link to="/unlimited">Unlimited</Link>.
						</strong>{" "}
						Random prompts, as many rounds as you like.
					</li>
					<li>
						<strong>
							<Link to="/party">Party</Link>.
						</strong>{" "}
						Play live with friends using a short code. Everyone answers the same
						prompts at the same time, and if you match a friend you split the
						climb.
					</li>
					<li>
						<strong>
							<Link to="/archive">The archive</Link>.
						</strong>{" "}
						Every past night since the first flight, so you can catch up on any
						you missed.
					</li>
				</ul>
				<p>
					New to the game? The <Link to="/how-to-play">how to play guide</Link>{" "}
					covers scoring, rarity tiers and streaks in detail.
				</p>
			</DocSection>

			<DocSection title="Who makes it">
				<p>
					Stardrift is a small, independent game made by a single developer
					based in Bhutan. It launched in {launched} and has had a new sky every
					night since. It’s free to play with no limits; a small ad after each
					flight helps pay for the servers, and players who{" "}
					<Link to="/support">support the game</Link> play ad-free.
				</p>
				<p>
					Ideas for prompts, bug reports and feedback are always welcome:{" "}
					<ContactEmail />. See the <Link to="/contact">contact page</Link> for
					more.
				</p>
			</DocSection>
		</DocPage>
	);
}
