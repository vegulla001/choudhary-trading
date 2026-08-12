/*
  Warnings:

  - You are about to drop the column `truckNo` on the `Trip` table. All the data in the column will be lost.
  - The primary key for the `Truck` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Truck` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[registration]` on the table `Truck` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `truckId` to the `Trip` table without a default value. This is not possible if the table is not empty.
  - Added the required column `registration` to the `Truck` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Trip" DROP CONSTRAINT "Trip_truckNo_fkey";

-- AlterTable
ALTER TABLE "Trip" DROP COLUMN "truckNo",
ADD COLUMN     "truckId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Truck" DROP CONSTRAINT "Truck_pkey",
ADD COLUMN     "registration" TEXT NOT NULL,
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Truck_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE UNIQUE INDEX "Truck_registration_key" ON "Truck"("registration");

-- AddForeignKey
ALTER TABLE "Trip" ADD CONSTRAINT "Trip_truckId_fkey" FOREIGN KEY ("truckId") REFERENCES "Truck"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
