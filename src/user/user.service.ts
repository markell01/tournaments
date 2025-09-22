import { prisma } from "../../utils/prisma";

export class UserService {
  async createUser(name: string) {
    try {
      const user = await prisma.user.create({
        data: { name }
      });

      return user;
    } catch (err) {
      throw err;
    }
  }

  async getUsers() {
    try {
      const users = await prisma.user.findMany();
      return users;
    } catch (err) {
      throw err;
    }
  }

  async updateUser(id: string, name: string) {
    try {
      const user = await prisma.user.update({
        where: { id },
        data: { name }
      });

      return user;
    } catch (err) {
      throw err;
    }
  }

  async deleteUser(id: string) {
    try {
      const user = await prisma.user.delete({
        where: { id }
      });

      return user;
    } catch(err) {
      throw err;
    }
  }

  async topUsers() {
    try {
      return await prisma.user.findMany({
        take: 10,
        orderBy: { rank: 'desc' },
        select: { name: true, rank: true }
      })
    } catch (err) {
      throw err
    }
  }
}