import { Router, Request, Response } from "express";
import usersRoutes from "./user.routes";
import authRoutes from "./auth.routes";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/ping", (req: Request, res: Response) => {
  res.json({ pong: true });
});

router.use("/auth", authRoutes);
router.use(authMiddleware);
router.use("/users", usersRoutes);

export default router;
