import { Request, Response } from "express";
import { User } from "../models/user.model";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { fullname, age, location, job } = req.body;

    const avatarUrl = (req.file as any)?.location;

    const user = await User.create({
      fullname,
      age,
      location,
      job,
      avatarUrl
    });

    res.status(201).json({
      message: "User created",
      data: user
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find();
    res.status(200).json({
      status: 200,
      message: "Users fetched successfully",
      data: users
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    res.status(200).json({
      status: 200,
      message: "User fetched successfully",
      data: user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { fullname, age, location, job } = req.body;

    const avatarUrl = (req.file as any)?.location;
    const user = await User.findByIdAndUpdate(id, { fullname, age, location, job, avatarUrl }, { new: true });
    res.status(200).json({
      status: 200,
      message: "User updated successfully",
      data: user
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.status(200).json({
      status: 200,
      message: "User deleted successfully"
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};