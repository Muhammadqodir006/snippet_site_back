import { prisma } from "../src/lib/prisma";

const snippets = [
  {
    title: "fetch bilan JSON olish (xatoliklarni tekshirish)",
    description: "API'dan ma'lumot olishning oddiy va xavfsiz usuli.",
    language: "typescript",
    tags: ["fetch", "async-await", "api"],
    code: `async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("HTTP xato: " + res.status);
  }
  return res.json() as Promise<T>;
}`,
  },
  {
    title: "Pagination (LIMIT / OFFSET)",
    description: "Ro'yxatni sahifalab olish.",
    language: "sql",
    tags: ["pagination", "select"],
    code: `SELECT id, title, created_at
FROM snippets
WHERE status = 'APPROVED'
ORDER BY created_at DESC
LIMIT 12 OFFSET 24;`,
  },
  {
    title: "CTE bilan eng mashhur snippetlar",
    description: "WITH yordamida avval like'larni sanab, keyin JOIN qilish.",
    language: "sql",
    tags: ["cte", "join", "advanced"],
    code: `WITH popular AS (
  SELECT snippet_id, COUNT(*) AS likes
  FROM likes
  GROUP BY snippet_id
)
SELECT s.title, p.likes
FROM snippets s
JOIN popular p ON p.snippet_id = s.id
ORDER BY p.likes DESC
LIMIT 10;`,
  },
  {
    title: "Prisma: filtr + sahifalash",
    description: "findMany bilan shart, tartib va sahifalash.",
    language: "typescript",
    tags: ["prisma", "pagination"],
    code: `const posts = await prisma.post.findMany({
  where: { published: true },
  orderBy: { createdAt: "desc" },
  skip: 0,
  take: 10,
});`,
  },
];

async function main() {
  // Faqat development uchun: qayta ishga tushirsangiz dublikat bo'lmasin
  await prisma.snippet.deleteMany();

  const author = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", name: "Admin", role: "ADMIN" },
  });

  for (const s of snippets) {
    await prisma.snippet.create({
      data: {
        title: s.title,
        description: s.description,
        code: s.code,
        language: s.language,
        status: "APPROVED",
        authorId: author.id,
        tags: {
          connectOrCreate: s.tags.map((name) => ({
            where: { name },
            create: { name },
          })),
        },
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());