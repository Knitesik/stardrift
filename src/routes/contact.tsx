import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactEmail, DocPage, DocSection } from "#/components/game/DocPage";
import { seo } from "#/lib/seo";

export const Route = createFileRoute("/contact")({
	head: () =>
		seo({
			title: "Contact",
			path: "/contact",
			description:
				"Get in touch about Stardrift: feedback, prompt ideas, bug reports, account and privacy requests.",
		}),
	component: Contact,
});

function Contact() {
	return (
		<DocPage eyebrow="Contact" title="Get in touch">
			<p>
				Stardrift is made by one person, and every email gets read. The best way
				to reach me is <ContactEmail />. I usually reply within a few days.
			</p>

			<DocSection title="What to write about">
				<ul>
					<li>
						<strong>Feedback and ideas.</strong> Something you love, something
						that annoys you, a prompt you’d like to see.
					</li>
					<li>
						<strong>Bug reports.</strong> Tell me what you were doing, what you
						expected and what happened instead. Your browser and device help
						too.
					</li>
					<li>
						<strong>An answer that should have counted.</strong> Include the
						night (or the prompt) and the answer you typed.
					</li>
					<li>
						<strong>Your account and data.</strong> Requests to see, correct or
						delete your data. The <Link to="/privacy">privacy policy</Link>{" "}
						explains what’s stored.
					</li>
					<li>
						<strong>Supporting the game.</strong> Questions about a payment or
						your supporter status. See the{" "}
						<Link to="/support">support page</Link>.
					</li>
				</ul>
			</DocSection>
		</DocPage>
	);
}
