/*
  Warnings:

  - You are about to drop the `circuit` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `constructor` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `driver` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `race` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `result` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "race" DROP CONSTRAINT "race_circuit_id_fkey";

-- DropForeignKey
ALTER TABLE "race" DROP CONSTRAINT "race_season_id_fkey";

-- DropForeignKey
ALTER TABLE "result" DROP CONSTRAINT "result_constructor_id_fkey";

-- DropForeignKey
ALTER TABLE "result" DROP CONSTRAINT "result_driver_id_fkey";

-- DropForeignKey
ALTER TABLE "result" DROP CONSTRAINT "result_race_id_fkey";

-- DropForeignKey
ALTER TABLE "season" DROP CONSTRAINT "season_champion_id_fkey";

-- DropForeignKey
ALTER TABLE "season" DROP CONSTRAINT "season_constructor_id_fkey";

-- DropTable
DROP TABLE "circuit";

-- DropTable
DROP TABLE "constructor";

-- DropTable
DROP TABLE "driver";

-- DropTable
DROP TABLE "race";

-- DropTable
DROP TABLE "result";
