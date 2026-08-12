/*
  Warnings:

  - The primary key for the `BusinessParty` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `BusinessParty` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `partyName` on the `TripCommission` table. All the data in the column will be lost.
  - You are about to drop the column `partyName` on the `TripDestination` table. All the data in the column will be lost.
  - You are about to drop the column `partyName` on the `TripSource` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `BusinessParty` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `name` to the `BusinessParty` table without a default value. This is not possible if the table is not empty.
  - Added the required column `partyId` to the `TripCommission` table without a default value. This is not possible if the table is not empty.
  - Added the required column `partyId` to the `TripDestination` table without a default value. This is not possible if the table is not empty.
  - Added the required column `partyId` to the `TripSource` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "TripCommission" DROP CONSTRAINT "TripCommission_partyName_fkey";

-- DropForeignKey
ALTER TABLE "TripDestination" DROP CONSTRAINT "TripDestination_partyName_fkey";

-- DropForeignKey
ALTER TABLE "TripSource" DROP CONSTRAINT "TripSource_partyName_fkey";

-- AlterTable
ALTER TABLE "BusinessParty" DROP CONSTRAINT "BusinessParty_pkey",
ADD COLUMN     "address" TEXT,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "BusinessParty_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "TripCommission" DROP COLUMN "partyName",
ADD COLUMN     "partyId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "TripDestination" DROP COLUMN "partyName",
ADD COLUMN     "partyId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "TripSource" DROP COLUMN "partyName",
ADD COLUMN     "partyId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "BusinessParty_name_key" ON "BusinessParty"("name");

-- AddForeignKey
ALTER TABLE "TripSource" ADD CONSTRAINT "TripSource_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripDestination" ADD CONSTRAINT "TripDestination_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripCommission" ADD CONSTRAINT "TripCommission_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
