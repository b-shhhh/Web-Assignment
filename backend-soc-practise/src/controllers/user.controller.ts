import { Request, Response } from "express";
import { UserServices } from "../services/user.services";
import { UpdateUserDTO, CreateUserDTO } from "../dtos/user.dtos";
import { z } from "zod";

let userServices: UserServices = new UserServices();

export class UserController {

  createUser = (req: Request, res: Response) => {
    try {
      const parsedData: CreateUserDTO = CreateUserDTO.parse(req.body);
      const newUser = userServices.createUser(parsedData);
      return res.status(201).json(newUser);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error });
      }
      return res.status(400).json({ error: error.message });
    }
  }

  getAllUsers = (req: Request, res: Response) =>{
    const users = userServices.getAllUsers();
    return res.json(users);
  }

  getUserById(req: Request, res: Response) {
    try {
      const user = userServices.getUserById(req.params.id);
      return res.json(user);
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  }

   updateUser(req: Request, res: Response) {
    try {
      const parsedData: UpdateUserDTO = UpdateUserDTO.parse(req.body);
      const updatedUser = userServices.updateUser(req.params.id, parsedData);
      return res.json(updatedUser);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error});
      }
      return res.status(404).json({ error: error.message });
    }
  }

  deleteUser(req: Request, res: Response) {
    try {
      userServices.deleteUser(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  }
}