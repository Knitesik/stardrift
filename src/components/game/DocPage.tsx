import { Panel, Shell } from "./Shell";

/** Where questions, feedback and data requests go. */
export const CONTACT_EMAIL = "neetesh2000@gmail.com";

/** A reading page: eyebrow, title, optional date line, then sections. */
export function DocPage({
	eyebrow,
	title,
	updated,
	children,
}: {
	eyebrow: string;
	title: string;
	/** "Last updated …" line under the title */
	updated?: string;
	children: React.ReactNode;
}) {
	return (
		<Shell>
			<Panel className="mx-auto max-w-2xl">
				<p className="text-xs uppercase tracking-[0.3em] text-[var(--sd-gold)]">
					{eyebrow}
				</p>
				<h1 className="font-display mt-2 text-4xl text-[var(--sd-ink)]">
					{title}
				</h1>
				{updated && (
					<p className="mt-2 text-sm text-[var(--sd-dim)]">
						Last updated {updated}
					</p>
				)}
				<div className="mt-6 grid gap-6 text-[var(--sd-dim)] [&_a]:text-[var(--sd-gold)] [&_a]:underline [&_strong]:text-[var(--sd-ink)] [&_ol]:grid [&_ol]:list-decimal [&_ol]:gap-2 [&_ol]:pl-5 [&_ul]:grid [&_ul]:list-disc [&_ul]:gap-2 [&_ul]:pl-5">
					{children}
				</div>
			</Panel>
		</Shell>
	);
}

export function DocSection({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section className="grid gap-2">
			<h2 className="font-display text-xl text-[var(--sd-ink)]">{title}</h2>
			{children}
		</section>
	);
}

export function ContactEmail() {
	return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}
