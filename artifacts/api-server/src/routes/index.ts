import { Router, type IRouter } from "express";
import healthRouter from "./health";
import projectsRouter from "./projects";
import galleryRouter from "./gallery";
import recruitmentRouter from "./recruitment";

const router: IRouter = Router();

router.use(healthRouter);
router.use(projectsRouter);
router.use(galleryRouter);
router.use(recruitmentRouter);

export default router;
