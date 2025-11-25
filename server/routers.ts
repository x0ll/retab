import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { storagePut } from "./storage";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  reports: router({
    list: protectedProcedure.query(({ ctx }) =>
      db.getReportsByUserId(ctx.user.id)
    ),
    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          location: z.string().min(1),
          severity: z.enum(["low", "medium", "high"]),
        })
      )
      .mutation(({ ctx, input }) =>
        db.createReport(ctx.user.id, {
          ...input,
          status: "open",
        })
      ),
    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(({ input }) => db.getReportById(input.id)),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["open", "in_progress", "resolved", "closed"]).optional(),
          description: z.string().optional(),
        })
      )
      .mutation(({ input }) =>
        db.updateReport(input.id, {
          status: input.status,
          description: input.description,
        })
      ),
  }),

  files: router({
    uploadFile: protectedProcedure
      .input(
        z.object({
          reportId: z.number(),
          filename: z.string(),
          fileBuffer: z.instanceof(Buffer),
          mimeType: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const fileKey = `reports/${ctx.user.id}/${input.reportId}/${Date.now()}-${input.filename}`;
        const { url } = await storagePut(
          fileKey,
          input.fileBuffer,
          input.mimeType
        );

        return db.createFile({
          reportId: input.reportId,
          userId: ctx.user.id,
          filename: input.filename,
          fileKey,
          url,
          mimeType: input.mimeType,
          fileSize: input.fileBuffer.length,
        });
      }),
    getByReport: protectedProcedure
      .input(z.object({ reportId: z.number() }))
      .query(({ input }) => db.getFilesByReportId(input.reportId)),
    delete: protectedProcedure
      .input(z.object({ fileId: z.number() }))
      .mutation(({ input }) => db.deleteFile(input.fileId)),
  }),
});

export type AppRouter = typeof appRouter;
