/*
  Warnings:

  - You are about to drop the column `selAAgentName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selAComm` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selARate` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selAWeight` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selBAgentName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selBComm` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selBRate` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `selBWeight` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `sellerAName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `sellerBName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supAAgentName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supAComm` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supARate` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supAWeight` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supBAgentName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supBComm` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supBRate` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supBWeight` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supplierAName` on the `Trip` table. All the data in the column will be lost.
  - You are about to drop the column `supplierBName` on the `Trip` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "CommissionRole" AS ENUM ('SUPPLIER_AGENT', 'SELLER_AGENT');

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_selAAgentName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_selBAgentName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_sellerAName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_sellerBName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_supAAgentName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_supBAgentName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_supplierAName_fkey";

-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_supplierBName_fkey";

-- AlterTable
ALTER TABLE "Trip" DROP COLUMN "selAAgentName",
DROP COLUMN "selAComm",
DROP COLUMN "selARate",
DROP COLUMN "selAWeight",
DROP COLUMN "selBAgentName",
DROP COLUMN "selBComm",
DROP COLUMN "selBRate",
DROP COLUMN "selBWeight",
DROP COLUMN "sellerAName",
DROP COLUMN "sellerBName",
DROP COLUMN "supAAgentName",
DROP COLUMN "supAComm",
DROP COLUMN "supARate",
DROP COLUMN "supAWeight",
DROP COLUMN "supBAgentName",
DROP COLUMN "supBComm",
DROP COLUMN "supBRate",
DROP COLUMN "supBWeight",
DROP COLUMN "supplierAName",
DROP COLUMN "supplierBName";

-- CreateTable
CREATE TABLE "TripSource" (
    "id" SERIAL NOT NULL,
    "tripId" INTEGER NOT NULL,
    "partyName" TEXT NOT NULL,
    "weight" DECIMAL(10,2) NOT NULL,
    "rate" DECIMAL(10,2) NOT NULL,
    "label" TEXT NOT NULL,

    CONSTRAINT "TripSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TripDestination" (
    "id" SERIAL NOT NULL,
    "tripId" INTEGER NOT NULL,
    "partyName" TEXT NOT NULL,
    "weight" DECIMAL(10,2) NOT NULL,
    "rate" DECIMAL(10,2) NOT NULL,
    "label" TEXT NOT NULL,

    CONSTRAINT "TripDestination_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TripCommission" (
    "id" SERIAL NOT NULL,
    "tripId" INTEGER NOT NULL,
    "agentName" TEXT NOT NULL,
    "role" "CommissionRole" NOT NULL,
    "partyName" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "sourceLeg" TEXT NOT NULL,

    CONSTRAINT "TripCommission_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TripSource" ADD CONSTRAINT "TripSource_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripSource" ADD CONSTRAINT "TripSource_partyName_fkey" FOREIGN KEY ("partyName") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripDestination" ADD CONSTRAINT "TripDestination_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripDestination" ADD CONSTRAINT "TripDestination_partyName_fkey" FOREIGN KEY ("partyName") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripCommission" ADD CONSTRAINT "TripCommission_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripCommission" ADD CONSTRAINT "TripCommission_agentName_fkey" FOREIGN KEY ("agentName") REFERENCES "Agent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripCommission" ADD CONSTRAINT "TripCommission_partyName_fkey" FOREIGN KEY ("partyName") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
