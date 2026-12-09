import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactEmail, DocPage, DocSection } from "#/components/game/DocPage";
import { seo } from "#/lib/seo";

const LAST_UPDATED = "9 December 2026";

export const Route = createFileRoute("/terms")({
	head: () =>
		seo({
			title: "Terms of use",
			path: "/terms",
			description:
				"The rules for playing Stardrift: accounts, answers and party names, supporting the game, and our responsibilities.",
		}),
	component: Terms,
});

function Terms() {
	return (
		<DocPage eyebrow="Terms" title="Terms of use" updated={LAST_UPDATED}>
			<p>
				These terms cover your use of Stardrift, the website and game. By
				playing, you agree to them. If you don’t, please don’t use the game.
			</p>

			<DocSection title="Playing the game">
				<p>
					Stardrift is free to play. You can play as a guest or sign in with an
					account. Keep your sign-in details to yourself; you’re responsible for
					what happens on your account.
				</p>
			</DocSection>

			<DocSection title="Fair play">
				<p>Please don’t:</p>
				<ul>
					<li>
						use bots, scripts or multiple accounts to influence answer counts,
						scores or the leaderboard;
					</li>
					<li>
						try to break, overload or get around the security of the game;
					</li>
					<li>
						enter answers, display names or party names that are hateful,
						harassing, sexually explicit or impersonate someone else.
					</li>
				</ul>
				<p>
					I may remove names or results, or suspend accounts, that break these
					rules.
				</p>
			</DocSection>

			<DocSection title="Your answers">
				<p>
					Answers you type are counted together with everyone else’s to work out
					rarity, and may be shown back in aggregate, for example as the most
					common or rarest answers to a prompt. In a party, the other players in
					that party see your answers.
				</p>
			</DocSection>

			<DocSection title="Supporting the game">
				<p>
					Supporting Stardrift is optional and voluntary. Supporters play
					ad-free and get a star on the leaderboard while signed in with the
					email they supported with. Payments are processed by a third-party
					provider. If something went wrong with a payment, email me and I’ll
					sort it out.
				</p>
			</DocSection>

			<DocSection title="Ads">
				<p>
					Players who aren’t supporters see a small ad after each flight, served
					by Google AdSense. How that works, and your choices about personalised
					ads, are explained in the <Link to="/privacy">privacy policy</Link>.
				</p>
			</DocSection>

			<DocSection title="The game, as is">
				<p>
					Stardrift is a hobby project provided as is. I do my best to keep it
					running and fair, but I can’t promise it will always be available,
					error-free, or that scores and streaks will never be lost. To the
					extent the law allows, I’m not liable for any loss arising from your
					use of the game.
				</p>
				<p>
					The game’s name, design, artwork and prompts belong to Stardrift and
					may not be copied without permission.
				</p>
			</DocSection>

			<DocSection title="Changes">
				<p>
					I may update these terms as the game changes. The date at the top
					shows when they last changed, and continuing to play means you accept
					the current version.
				</p>
			</DocSection>

			<DocSection title="Contact">
				<p>
					Questions about these terms: <ContactEmail />.
				</p>
			</DocSection>
		</DocPage>
	);
}
