import Fastify from "fastify";
import "dotenv/config";
const fastify = Fastify({
  logger: true,
});

// Declare a route
fastify.get("/", async function handler(request, reply) {
  return { hello: "world" };
});

// Run the server!
try {
  await fastify.listen({ port: Number(process.env.PORT) ?? 8080 });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
