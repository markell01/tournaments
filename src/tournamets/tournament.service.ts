import { prisma } from "../../utils/prisma";

export class TournamentService {
  async startTournament(name: string) {
    try {
      const tournament = await prisma.tournament.create({
        data: { name }
      });

      let participants = await prisma.user.findMany();

      let round = 1;
      while (participants.length > 1) {
        console.log(`Раунд: ${round}, кол-во участников: ${participants.length}`);

        const pairs = this.createPairs(participants);
        const participantsForNextRound = [];

        for (let pair of pairs) {
          const winnerId: string = await this.match(pair, tournament.id)
          const winner = await prisma.user.findUnique({
            where: { id: winnerId }
          })
          
          participantsForNextRound.push(winner)
        }

        participants = participantsForNextRound;
        round += 1;
      }

      let champion = participants[0];
      console.log(`Победитель турнира: ID ${champion.id}`);

      champion = await prisma.user.update({
        where: { id: champion.id },
        data: { rank: { increment: 10 } }
      });

      await prisma.tournament.update({
        where: { id: tournament.id },
        data: {
          winnerId: champion.id,
          status: "finished"
        }
      });

      return champion;
    } catch (err) {
      return err;
    }
  }

  private createPairs(participants: { id: string, name: string, rank: number }[]) {
    try {
      const pairs: [string, string][] = [];

      for (let i = 0; i < participants.length; i += 2) {
        pairs.push([participants[i].id, participants[i + 1].id])
      }

      return pairs;
    } catch (err) {
      return err;
    }
  }

  private async match(pair: [string, string], tournamentId: string) {
    try {
      const scoreA = Math.floor(Math.random() * 10) + 1;
      const scoreB = Math.floor(Math.random() * 10) + 1;
      const winner = scoreA > scoreB ? pair[0] : pair[1];

      await prisma.match.create({
        data: {
          tournamentId,
          winnerId: winner,
          playerA_Id: pair[0],
          playerB_Id: pair[1]
        }
      })

      return winner;
    } catch (err) {
      throw err;
    }
  }

  async getMatches(tournamentId: string) {
    try {
      return await prisma.match.findMany({
        where: { tournamentId }
      })
    } catch (err) {
      throw err;
    }
  }
}