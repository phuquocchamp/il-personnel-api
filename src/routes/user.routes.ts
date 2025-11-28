import express from "express";
import { createUser, deleteUserById, getUserById, getUsers, updateUserById } from "../controllers/user.controller";
import { uploadSingle } from "../middlewares/upload.handle";

const router = express.Router();

router.get("/welcome", (req, res) => {
  res
    .status(200)
    .json({
    status: 200,
    message: "Welcome to the Users Management API"
  });
});


router.post("/", uploadSingle("avatar"), createUser);
router.get("/", getUsers);


router.get("/:id", getUserById);
router.put("/:id", uploadSingle("avatar"), updateUserById);

router.delete("/:id", deleteUserById);

export default router;
