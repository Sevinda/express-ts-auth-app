import express from "express";
import { getUsers, deleteUserById } from "../db/users";

export const getAllUsers = async (
  _req: express.Request,
  res: express.Response
) => {
  try {
    const users = await getUsers();
    return res.status(200).json(users);
  } catch (error) {
    console.error(error);
    return res.sendStatus(400);
  }
};

export const deleteUser = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const { id } = req.params;
    const user = await deleteUserById(id);
    return res.sendStatus(204).json(user);
  } catch (error) {
    console.error(error);
    return res.sendStatus(400);
  }
};
