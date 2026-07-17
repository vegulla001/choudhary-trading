-- CreateEnum
CREATE TYPE "PartyType" AS ENUM ('SUPPLIER', 'SELLER', 'BOTH');

-- CreateTable
CREATE TABLE "Truck" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Truck_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessParty" (
    "id" TEXT NOT NULL,
    "type" "PartyType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BusinessParty_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Agent" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Agent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Trip" (
    "id" SERIAL NOT NULL,
    "slNo" INTEGER,
    "tripDate" TIMESTAMP(3) NOT NULL,
    "truckNo" TEXT NOT NULL,
    "supplierAName" TEXT NOT NULL,
    "supAAgentName" TEXT NOT NULL,
    "supAWeight" DECIMAL(10,2) NOT NULL,
    "supARate" DECIMAL(10,2) NOT NULL,
    "supAComm" DECIMAL(10,2) NOT NULL,
    "supplierBName" TEXT,
    "supBAgentName" TEXT,
    "supBWeight" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "supBRate" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "supBComm" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "sellerAName" TEXT NOT NULL,
    "selAAgentName" TEXT NOT NULL,
    "selAWeight" DECIMAL(10,2) NOT NULL,
    "selARate" DECIMAL(10,2) NOT NULL,
    "selAComm" DECIMAL(10,2) NOT NULL,
    "sellerBName" TEXT,
    "selBAgentName" TEXT,
    "selBWeight" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "selBRate" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "selBComm" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "transportAmount" DECIMAL(10,2) NOT NULL,
    "otherCosts" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Trip_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_truckNo_fkey" FOREIGN KEY ("truckNo") REFERENCES "Truck"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_supplierAName_fkey" FOREIGN KEY ("supplierAName") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_supAAgentName_fkey" FOREIGN KEY ("supAAgentName") REFERENCES "Agent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_supplierBName_fkey" FOREIGN KEY ("supplierBName") REFERENCES "BusinessParty"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_supBAgentName_fkey" FOREIGN KEY ("supBAgentName") REFERENCES "Agent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_sellerAName_fkey" FOREIGN KEY ("sellerAName") REFERENCES "BusinessParty"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_selAAgentName_fkey" FOREIGN KEY ("selAAgentName") REFERENCES "Agent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_sellerBName_fkey" FOREIGN KEY ("sellerBName") REFERENCES "BusinessParty"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_selBAgentName_fkey" FOREIGN KEY ("selBAgentName") REFERENCES "Agent"("id") ON DELETE SET NULL ON UPDATE CASCADE;
