import { Request, Response } from "express";
import { app } from "../main";
import { UserService } from "./user.service";

export class UsersController {
  constructor(
    private userService: UserService
  ) {
    app.post('/create-user', (req: Request, res: Response) => { this.create(req, res) });
    app.get('/get-users', (req: Request, res: Response) => { this.get(req, res)});
    app.patch('/update-user/:id', (req: Request, res: Response) => { this.update(req, res) })
    app.delete('/delete-user/:id', (req: Request, res: Response) => { this.delete(req, res) })
    app.get('/users/top', (req: Request, res: Response) => { this.getTopUsers(req, res) })
  }

  async create(req: Request, res: Response) {
    try {
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: 'Name is required' });
      }

      const result = await this.userService.createUser(name);
      return res.status(201).json(result);
    } catch(err) {
      return res.json({ err_message: err.message })
    }
  }

  async get(req: Request, res: Response) {
    try{
      const users = await this.userService.getUsers();
      return res.status(200).json(users);
    } catch(err) {
      return res.status(500).json({ err_message: err.message })
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name } = req.body;

      if (!name) {
        return res.status(400).json({ error: 'Name is required' });
      }

      const user = await this.userService.updateUser(id, name);
      return res.status(200).json(user);
    } catch(err) {
      return res.status(500).json({ err_message: err.message }) 
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await this.userService.deleteUser(id)
      return res.status(200).json(user);
    } catch(err) {
      return res.status(500).json({ err_message: err.message })
    }
  }

  async getTopUsers(req: Request, res: Response) {
    try {
      const top = await this.userService.topUsers()
      return res.status(200).json({ 'Топ 10 пользователей:' : top })
    } catch (err) {
      return res.status(500).json({ err_message: err.message })
    }
  }
}