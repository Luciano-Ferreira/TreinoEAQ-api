import { openai } from "@ai-sdk/openai";
import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  tool,
  UIMessage,
} from "ai";
import { FastifyInstance } from "fastify";
import z from "zod";

import { WeekDay } from "../generated/prisma/enums.js";

export const aiRoutes = async (app: FastifyInstance) => {
  app.post("/ai", async function (request, reply) {
    const { messages } = request.body as { messages: UIMessage[] };
    const result = streamText({
      model: openai("gpt-4o-mini"),
      system: "",
      tools: {
        createWorkoutPlan: tool({
          description: "Cria um novo plano de treino completo",
          inputSchema: z.object({
            id: z.uuid(),
            name: z.string().describe("Array com exa").trim().min(1),
            workoutDays: z
              .array(
                z.object({
                  name: z.string().trim().min(1),
                  weekDay: z.enum(WeekDay),
                  isRest: z.boolean().default(false),
                  estimatedDurationInSeconds: z.number().min(1),
                  coverImageUrl: z.url().optional(),
                  exercises: z.array(
                    z.object({
                      order: z.number().min(0),
                      name: z.string().trim().min(1),
                      sets: z.number().min(1),
                      reps: z.number().min(1),
                      restTimeInSeconds: z.number().min(1),
                    }),
                  ),
                }),
              )
              .min(1),
          }),
        }),
      },
      stopWhen: stepCountIs(5),
      messages: await convertToModelMessages(messages),
    });
    const response = result.toUIMessageStreamResponse();

    reply.status(response.status);
    response.headers.forEach((value, key) => reply.header(key, value));
    return reply.send(response.body);
  });
};
