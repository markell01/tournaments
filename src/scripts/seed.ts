import { prisma } from "../../utils/prisma";

async function seed() {
  const count = 64; // кол-во участников должно быть равным 2 в какой-то степени

  console.log(`Создание пользователей`)

  const users = [];
  for (let i = 0; i < count; i++) {
    users.push({
      "name": `Player_${i}`
    })
  }

  const createdUsers = await prisma.user.createMany({
    data: users
  })

  console.log('Создание пользователей закончено: ', createdUsers)
}

seed();