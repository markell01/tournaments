-- DropForeignKey
ALTER TABLE "public"."tournament" DROP CONSTRAINT "tournament_winnerId_fkey";

-- AlterTable
ALTER TABLE "public"."tournament" ALTER COLUMN "status" SET DEFAULT 'running',
ALTER COLUMN "winnerId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."tournament" ADD CONSTRAINT "tournament_winnerId_fkey" FOREIGN KEY ("winnerId") REFERENCES "public"."user"("id") ON DELETE SET NULL ON UPDATE CASCADE;
