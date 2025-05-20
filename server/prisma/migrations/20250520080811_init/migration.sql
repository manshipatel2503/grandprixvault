/*
  Warnings:

  - You are about to drop the `constructor` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "season" DROP CONSTRAINT "season_constructor_id_fkey";

-- DropTable
DROP TABLE "constructor";

-- CreateTable
CREATE TABLE "f1_constructor" (
    "constructor_id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nationality" TEXT NOT NULL,

    CONSTRAINT "f1_constructor_pkey" PRIMARY KEY ("constructor_id")
);

-- AddForeignKey
ALTER TABLE "season" ADD CONSTRAINT "season_constructor_id_fkey" FOREIGN KEY ("constructor_id") REFERENCES "f1_constructor"("constructor_id") ON DELETE RESTRICT ON UPDATE CASCADE;
