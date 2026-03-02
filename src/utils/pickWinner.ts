import type { Participant, Feature } from "../state/types";

export function pickWinner(args: {
  participants: Participant[];
  fairMode: boolean;
  feature: Feature;
  lastWinnerId?: string;
}): Participant {
  const { participants, fairMode, lastWinnerId } = args;

  if (participants.length === 0) {
    throw new Error("No participants");
  }

  const pool =
    fairMode && lastWinnerId && participants.length > 1
      ? participants.filter((p) => p.id !== lastWinnerId)
      : participants;

  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? participants[0];
}
