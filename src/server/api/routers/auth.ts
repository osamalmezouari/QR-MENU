import { z } from "zod";
import { createTRPCRouter, privateProcedure } from "~/server/api/trpc";

export const authRouter = createTRPCRouter({
  getProfile: privateProcedure.query(({ ctx }) => {
    return ctx.db.profiles.findFirstOrThrow({
      where: {
        id: ctx.user.id,
      },
    });
  }),

  scheduleAccountDeletion: privateProcedure.mutation(async ({ ctx }) => {
    const deletionDate = new Date();
    deletionDate.setDate(deletionDate.getDate() + 90);

    await ctx.db.profiles.update({
      where: {
        id: ctx.user.id,
      },
      data: {
        scheduledDeletionAt: deletionDate,
      },
    });

    return {
      scheduledDeletionAt: deletionDate,
      message: "Account deletion scheduled successfully",
    };
  }),

  cancelAccountDeletion: privateProcedure.mutation(async ({ ctx }) => {
    await ctx.db.profiles.update({
      where: {
        id: ctx.user.id,
      },
      data: {
        scheduledDeletionAt: null,
      },
    });

    return {
      message: "Account deletion cancelled successfully",
    };
  }),
});
