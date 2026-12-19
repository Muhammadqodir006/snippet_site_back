import { Request, Response, NextFunction } from "express";
import * as service from "./snippets.service";
import { listQuerySchema } from "./snippets.schema";

export async function list(req: Request, res: Response, next: NextFunction) {
  try {
    const query = listQuerySchema.parse(req.query);
    res.json(await service.listSnippets(query));
  } catch (err) {
    next(err);
  }
}

export async function filters(_req: Request, res: Response, next: NextFunction) {
  try {
    res.json(await service.getFilters());
  } catch (err) {
    next(err);
  }
}

export async function getOne(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
) {
  try {
    const snippet = await service.getSnippetById(req.params.id);
    if (!snippet) {
      res.status(404).json({ message: "Snippet topilmadi" });
      return;
    }
    res.json(snippet);
  } catch (err) {
    next(err);
  }
}