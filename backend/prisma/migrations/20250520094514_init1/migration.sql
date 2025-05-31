/*
  Warnings:

  - You are about to drop the column `sulg` on the `driver` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[slug]` on the table `driver` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `driver` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "driver_sulg_key";

-- AlterTable
ALTER TABLE "driver" DROP COLUMN "sulg",
ADD COLUMN     "slug" VARCHAR(100) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "driver_slug_key" ON "driver"("slug");
