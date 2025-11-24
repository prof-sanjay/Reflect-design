import express from "express";

import {
  getAllUsers,
  updateUser,
  assignTherapist,
  createPrompt,
  getAllPrompts,
  updatePrompt,
  deletePrompt,
  sendBroadcastNotification,
  getAlerts,
  resolveAlert,
  monitorRiskLevels,
} from "../controllers/adminController.js";

import { deleteUserController } from "../controllers/userController.js";

// ✅ import correct middlewares
import { protect, authorize } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// -------------------- USER MANAGEMENT --------------------
router.get("/users", protect, authorize("admin"), getAllUsers);
router.put("/users/:userId", protect, authorize("admin"), updateUser);
router.post("/assign-therapist", protect, authorize("admin"), assignTherapist);

// -------------------- PROMPT MANAGEMENT --------------------
router.post("/prompts", protect, authorize("admin"), createPrompt);
router.get("/prompts", protect, authorize("admin"), getAllPrompts);
router.put("/prompts/:promptId", protect, authorize("admin"), updatePrompt);
router.delete("/prompts/:promptId", protect, authorize("admin"), deletePrompt);

// -------------------- NOTIFICATIONS --------------------
router.post("/broadcast", protect, authorize("admin"), sendBroadcastNotification);

// -------------------- ALERTS --------------------
router.get("/alerts", protect, authorize("admin"), getAlerts);
router.put("/alerts/:alertId/resolve", protect, authorize("admin"), resolveAlert);
router.post("/monitor-risk", protect, authorize("admin"), monitorRiskLevels);

// -------------------- DELETE USER (ADMIN ONLY) --------------------
router.delete("/admin/users/:id", protect, authorize("admin"), deleteUserController);

export default router;
