import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { EPOCH, isDateKey, latestClosedDate } from "./engine";
import type { TierId } from "./rarity";

export interface PromptRecap {
	id: string;
	text: string;
	category: string;
	/** players counted for this prompt, across every mode */
	players: number;
	/** how many answers the game accepts */
	acceptedCount: number;
	/** how many different answers someone actually gave */
	givenCount: number;
	/** most common answers given */
	common: { answer: string; share: number }[];
	/** rarest answers someone actually gave */
	rarest: { answer: string; share: number }[];
	/** a few valid answers nobody has given yet */
	unclaimed: string[];
	/** players per rarity tier */
	tiers: Partial<Record<TierId, number>>;
}

export interface NightRecap {
	date: string;
	/** players who finished this night's flight */
	finishers: number;
	prompts: PromptRecap[];
}

/** A night that has ended everywhere: its prompts and what everyone said. */
export const getNightRecap = createServerFn({ method: "GET" })
	.validator((data: unknown) =>
		z
			.object({ date: z.string().refine(isDateKey, "Invalid date") })
			.parse(data),
	)
	.handler(async ({ data }): Promise<NightRecap | null> => {
		if (data.date < EPOCH || data.date > latestClosedDate()) return null;
		const { readNightRecap } = await import("./recap.server");
		return readNightRecap(data.date);
	});
