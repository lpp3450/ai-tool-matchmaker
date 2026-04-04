import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { emailSubscribers } from "../drizzle/schema";
import { z } from "zod";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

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

  email: router({
    subscribe: publicProcedure
      .input(z.object({
        email: z.string().email(),
        goal: z.string().optional(),
        persona: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db.insert(emailSubscribers).values({
          email: input.email,
          goal: input.goal ?? null,
          persona: input.persona ?? null,
        });
        return { success: true };
      }),

    sendResults: publicProcedure
      .input(z.object({
        toEmail: z.string().email(),
        bestMatchName: z.string(),
        bestMatchDescription: z.string(),
        bestMatchLearnMoreUrl: z.string(),
        bestMatchVibeCheckUseWhen: z.string(),
        bestMatchVibeCheckSkipWhen: z.string(),
        bestMatchBeginnerPrompt: z.string(),
        alternateNames: z.array(z.string()),
        goal: z.string(),
        persona: z.string(),
      }))
      .mutation(async ({ input }) => {
        const alternatesHtml = input.alternateNames
          .map(name => `<li style="margin-bottom:6px;">✅ ${name}</li>`)
          .join("");

        const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your AI Tool Match</title>
</head>
<body style="font-family: Georgia, serif; background-color: #f8fafc; margin: 0; padding: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08);">
    
    <!-- Header -->
    <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); padding: 40px 40px 32px; text-align: center;">
      <p style="color: #0d9488; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; margin: 0 0 12px;">AI Tool Matchmaker</p>
      <h1 style="color: #ffffff; font-size: 28px; margin: 0; font-weight: 700; line-height: 1.3;">Your AI Tool Results Are In!</h1>
      <p style="color: #94a3b8; font-size: 15px; margin: 12px 0 0;">Based on your goal: <strong style="color: #e2e8f0;">${input.goal}</strong> &bull; Role: <strong style="color: #e2e8f0;">${input.persona}</strong></p>
    </div>

    <!-- Best Match -->
    <div style="padding: 36px 40px 24px;">
      <div style="background: #f0fdfa; border: 2px solid #0d9488; border-radius: 12px; padding: 28px;">
        <div style="display: flex; align-items: center; margin-bottom: 16px;">
          <span style="background: #0d9488; color: white; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 4px 12px; border-radius: 20px;">⭐ Best Match</span>
        </div>
        <h2 style="color: #0f172a; font-size: 24px; margin: 0 0 10px;">${input.bestMatchName}</h2>
        <p style="color: #475569; font-size: 15px; line-height: 1.6; margin: 0 0 20px;">${input.bestMatchDescription}</p>
        
        <div style="background: #ffffff; border-radius: 8px; padding: 16px; margin-bottom: 16px; border: 1px solid #e2e8f0;">
          <p style="font-size: 13px; font-weight: 700; color: #0d9488; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px;">✅ Use it when...</p>
          <p style="color: #334155; font-size: 14px; margin: 0;">${input.bestMatchVibeCheckUseWhen}</p>
        </div>
        
        <div style="background: #ffffff; border-radius: 8px; padding: 16px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
          <p style="font-size: 13px; font-weight: 700; color: #dc2626; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px;">⚠️ Skip it when...</p>
          <p style="color: #334155; font-size: 14px; margin: 0;">${input.bestMatchVibeCheckSkipWhen}</p>
        </div>

        <div style="background: #f8fafc; border-radius: 8px; padding: 16px; margin-bottom: 20px; border: 1px solid #e2e8f0;">
          <p style="font-size: 13px; font-weight: 700; color: #7c3aed; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 8px;">💡 Starter Prompt</p>
          <p style="color: #334155; font-size: 14px; font-style: italic; margin: 0;">"${input.bestMatchBeginnerPrompt}"</p>
        </div>

        <a href="${input.bestMatchLearnMoreUrl}" style="display: inline-block; background: #0d9488; color: white; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 700; font-size: 15px;">
          Learn More About ${input.bestMatchName} →
        </a>
      </div>
    </div>

    <!-- Alternates -->
    <div style="padding: 0 40px 32px;">
      <h3 style="color: #0f172a; font-size: 18px; margin: 0 0 12px;">Also Worth Exploring</h3>
      <ul style="padding: 0; margin: 0; list-style: none; color: #475569; font-size: 15px;">
        ${alternatesHtml}
      </ul>
    </div>

    <!-- CTA -->
    <div style="background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 28px 40px; text-align: center;">
      <p style="color: #475569; font-size: 14px; margin: 0 0 16px;">Want personalized guidance on which AI tools are right for your organization?</p>
      <a href="tel:5708721096" style="display: inline-block; background: #0f172a; color: white; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 700; font-size: 15px;">
        📞 Book a Strategy Call: (570) 872-1096
      </a>
    </div>

    <!-- Footer -->
    <div style="padding: 20px 40px; text-align: center; border-top: 1px solid #f1f5f9;">
      <p style="color: #94a3b8; font-size: 12px; margin: 0;">Made by Structures110's Dr. Lutheria Peters (Dr. Lu)</p>
      <p style="color: #cbd5e1; font-size: 11px; margin: 6px 0 0;">AI Tool Matchmaker &bull; Updated for 2026</p>
    </div>
  </div>
</body>
</html>`;

        try {
          const { data, error } = await resend.emails.send({
            from: "AI Tool Matchmaker <onboarding@resend.dev>",
            to: [input.toEmail],
            subject: `Your AI Tool Match: ${input.bestMatchName} 🎯`,
            html,
          });

          if (error) {
            console.error("[Resend] Error sending email:", error);
            throw new Error(error.message);
          }

          return { success: true, id: data?.id };
        } catch (err) {
          console.error("[Resend] Failed to send email:", err);
          throw new Error("Failed to send email. Please try again.");
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
