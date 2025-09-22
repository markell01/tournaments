import bodyParser from 'body-parser';
import express from 'express';
import { TournamentController } from './tournamets/tournament.controller';
import { TournamentService } from './tournamets/tournament.service';
import { UserService } from './user/user.service';
import { UsersController } from './user/user.controller';

export const app = express();

const bootstrap = async () => {
  app.use(bodyParser.json());

  const userService = new UserService();
  new UsersController(userService);

  const tournamentService = new TournamentService();
  new TournamentController(tournamentService);

  app.listen(3000, () => {
    console.log('app has been started on 3000 port')
  });
}

bootstrap()