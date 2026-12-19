import { Router } from "express";
import * as controller from "./snippets.controller";

const router = Router();

router.get("/", controller.list);
router.get("/filters", controller.filters);
router.get("/:id", controller.getOne);

export default router;