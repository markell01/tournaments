import { Request, Response } from "express";
import { app } from "../main";
import { TournamentService } from "./tournament.service";

export class TournamentController {
  constructor(
    private tournamentService: TournamentService
  ) {
    app.post('/start-tournament', (req: Request, res: Response) => { this.start(req, res) });
    app.get('/tournaments/:id/matches', (req: Request, res: Response) => { this.getMatches(req, res) });
  }

  async start(req: Request, res: Response) {
    try {
      const { name } = req.body;
      const champion = await this.tournamentService.startTournament(name);
      return res.status(200).json(champion);
    } catch (err) {
      return res.status(500).json({ err_message: err.message });
    }
  }

  async getMatches(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const matches = await this.tournamentService.getMatches(id);

      return res.status(200).json({ "Матчи турнира: ": matches});
    } catch (err) {
      return res.status(500).json({ err_message: err.message });
    }
  }
}