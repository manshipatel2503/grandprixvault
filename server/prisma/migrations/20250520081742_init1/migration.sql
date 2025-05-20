/*
  Warnings:

  - You are about to drop the column `constructor_id` on the `season` table. All the data in the column will be lost.
  - You are about to drop the `f1_constructor` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `team_id` to the `season` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "season" DROP CONSTRAINT "season_constructor_id_fkey";

-- AlterTable
ALTER TABLE "season" DROP COLUMN "constructor_id",
ADD COLUMN     "team_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "f1_constructor";

-- CreateTable
CREATE TABLE "team" (
    "team_id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nationality" TEXT NOT NULL,

    CONSTRAINT "team_pkey" PRIMARY KEY ("team_id")
);

-- CreateTable
CREATE TABLE "result" (
    "result_id" SERIAL NOT NULL,
    "race_id" TEXT NOT NULL,
    "driver_id" TEXT NOT NULL,
    "team_id" TEXT NOT NULL,
    "round" INTEGER NOT NULL,
    "grid" INTEGER NOT NULL,
    "laps" INTEGER NOT NULL,
    "time" TEXT NOT NULL,
    "points" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "result_pkey" PRIMARY KEY ("result_id")
);

-- CreateTable
CREATE TABLE "race" (
    "race_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "circuit_id" TEXT NOT NULL,
    "season_id" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "url" TEXT NOT NULL,

    CONSTRAINT "race_pkey" PRIMARY KEY ("race_id")
);

-- CreateTable
CREATE TABLE "circuit" (
    "circuit_id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "circuit_pkey" PRIMARY KEY ("circuit_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "result_race_id_driver_id_key" ON "result"("race_id", "driver_id");

-- AddForeignKey
ALTER TABLE "season" ADD CONSTRAINT "season_team_id_fkey" FOREIGN KEY ("team_id") REFERENCES "team"("team_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "result" ADD CONSTRAINT "result_race_id_fkey" FOREIGN KEY ("race_id") REFERENCES "race"("race_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "result" ADD CONSTRAINT "result_driver_id_fkey" FOREIGN KEY ("driver_id") REFERENCES "driver"("driver_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "result" ADD CONSTRAINT "result_team_id_fkey" FOREIGN KEY ("team_id") REFERENCES "team"("team_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "race" ADD CONSTRAINT "race_season_id_fkey" FOREIGN KEY ("season_id") REFERENCES "season"("year") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "race" ADD CONSTRAINT "race_circuit_id_fkey" FOREIGN KEY ("circuit_id") REFERENCES "circuit"("circuit_id") ON DELETE RESTRICT ON UPDATE CASCADE;
