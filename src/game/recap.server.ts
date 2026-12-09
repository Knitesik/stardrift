/**
 * Server-only: a finished night's prompts with what everyone answered.
 */
import { and, count, eq, isNotNull } from "drizzle-orm";
import { db } from "#/db/index";
import { dailyRuns } from "#/db/schema";
import { nightRound } from "./challenges.server";
import { ROUND_SIZE } from "./engine";
import { type TierId, tierForShare } from "./rarity";
import type { NightRecap } from "./recap";
import { weightedShares } from "./scoring.server";
import { getCounts } from "./tally.server";

const LISTED = 5;

async function finishers(dateKey: string) {
	try {
		const [row] = await db
			.select({ n: count() })
			.from(dailyRuns)
			.where(and(eq(dailyRuns.date, dateKey), isNotNull(dailyRuns.finishedAt)));
		return row?.n ?? 0;
	} catch {
		return 0;
	}
}

export async function readNightRecap(dateKey: string): Promise<NightRecap> {
	const [round, flown] = await Promise.all([
		nightRound(dateKey, ROUND_SIZE),
		finishers(dateKey),
	]);
	const counts = await getCounts(round.map((p) => p.id));
	const prompts = await Promise.all(
		round.map(async (p) => {
			const { rows, players } = await weightedShares(p.id, counts[p.id] ?? {});
			const byShare = [...rows].sort((a, b) => b.share - a.share);
			const given = byShare.filter((r) => r.count > 0);
			const common = given.slice(0, LISTED);
			const tiers: Partial<Record<TierId, number>> = {};
			for (const r of given) {
				const id = tierForShare(r.share).id;
				tiers[id] = (tiers[id] ?? 0) + r.count;
			}
			return {
				id: p.id,
				text: p.text,
				category: p.category,
				players,
				acceptedCount: rows.length,
				givenCount: given.length,
				common: common.map((r) => ({ answer: r.canonical, share: r.share })),
				rarest: given
					.filter((r) => !common.includes(r))
					.slice(-LISTED)
					.reverse()
					.map((r) => ({ answer: r.canonical, share: r.share })),
				unclaimed: byShare
					.filter((r) => r.count === 0)
					.slice(-LISTED)
					.map((r) => r.canonical),
				tiers,
			};
		}),
	);
	return { date: dateKey, finishers: flown, prompts };
}
