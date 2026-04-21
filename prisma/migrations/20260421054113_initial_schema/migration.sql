/*
  Warnings:

  - You are about to drop the column `isLineageJoin` on the `PersonDetails` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[phone]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "GalleryItem" ALTER COLUMN "visibility" SET DEFAULT 'PRIVATE';

-- AlterTable
ALTER TABLE "PersonDetails" DROP COLUMN "isLineageJoin";

-- CreateIndex
CREATE UNIQUE INDEX "User_phone_key" ON "User"("phone");
