/*
  Warnings:

  - You are about to drop the column `sourceLeg` on the `TripCommission` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "TripCommission" DROP COLUMN "sourceLeg",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "destinationId" INTEGER,
ADD COLUMN     "sourceId" INTEGER;

-- CreateIndex
CREATE INDEX "TripCommission_tripId_idx" ON "TripCommission"("tripId");

-- CreateIndex
CREATE INDEX "TripCommission_agentId_idx" ON "TripCommission"("agentId");

-- CreateIndex
CREATE INDEX "TripCommission_partyId_idx" ON "TripCommission"("partyId");

-- CreateIndex
CREATE INDEX "TripCommission_sourceId_idx" ON "TripCommission"("sourceId");

-- CreateIndex
CREATE INDEX "TripCommission_destinationId_idx" ON "TripCommission"("destinationId");

-- AddForeignKey
ALTER TABLE "TripCommission" ADD CONSTRAINT "TripCommission_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "TripSource"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripCommission" ADD CONSTRAINT "TripCommission_destinationId_fkey" FOREIGN KEY ("destinationId") REFERENCES "TripDestination"("id") ON DELETE CASCADE ON UPDATE CASCADE;
