import { z } from "zod";

export const createBoardBody = z
  .object({
    userId: z.string(), //user id of the client after he created his account,
    adminCode: z.string(), // owner
    controllerId: z.string().regex(/^board_\d+$/), // the board id
    numberOfValves: z.number().int().min(1).max(16), // number of valves in the board
    numberOfPumps: z.number().int().min(1).max(4),
  })
  .strict();
