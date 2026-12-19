import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";
import { ListQuery } from "./snippets.schema";

export async function listSnippets({ q, lang, tag, page, limit }: ListQuery) {
  const where: Prisma.SnippetWhereInput = {
    status: "APPROVED",
    ...(lang && { language: lang }),
    ...(tag && { tags: { some: { name: tag } } }),
    ...(q && {
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { code: { contains: q, mode: "insensitive" } },
      ],
    }),
  };

  const [items, total] = await Promise.all([
    prisma.snippet.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        title: true,
        description: true,
        code: true,
        language: true,
        createdAt: true,
        tags: { select: { name: true } },
        author: { select: { id: true, name: true, image: true } },
        _count: { select: { likes: true, comments: true } },
      },
    }),
    prisma.snippet.count({ where }),
  ]);

  return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
}

export function getSnippetById(id: string) {
  return prisma.snippet.findFirst({
    where: { id, status: "APPROVED" },
    include: {
      tags: { select: { name: true } },
      author: { select: { id: true, name: true, image: true } },
      comments: {
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          content: true,
          createdAt: true,
          user: { select: { id: true, name: true, image: true } },
        },
      },
      _count: { select: { likes: true } },
    },
  });
}

export async function getFilters() {
  const [langs, tags] = await Promise.all([
    prisma.snippet.groupBy({ by: ["language"], where: { status: "APPROVED" } }),
    prisma.tag.findMany({
      where: { snippets: { some: { status: "APPROVED" } } },
      select: { name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return {
    languages: langs.map((l) => l.language).sort(),
    tags: tags.map((t) => t.name),
  };
}