import { z } from "zod";

export const courseIdParamsSchema = z.object({
  courseId: z.string().uuid(),
});

export const enrollLearnerSchema = z.object({
  learnerId: z.string().trim().uuid(),
});
