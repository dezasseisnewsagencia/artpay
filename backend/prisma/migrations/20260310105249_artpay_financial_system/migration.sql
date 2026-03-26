/*
  Warnings:

  - You are about to drop the column `amount` on the `Purchase` table. All the data in the column will be lost.
  - You are about to drop the column `commission` on the `Purchase` table. All the data in the column will be lost.
  - Added the required column `artistAmount` to the `Purchase` table without a default value. This is not possible if the table is not empty.
  - Added the required column `platformAmount` to the `Purchase` table without a default value. This is not possible if the table is not empty.
  - Added the required column `totalAmount` to the `Purchase` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TransactionType" AS ENUM ('CREDIT', 'DEBIT');

-- AlterTable
ALTER TABLE "Purchase" DROP COLUMN "amount",
DROP COLUMN "commission",
ADD COLUMN     "artistAmount" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "platformAmount" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "totalAmount" DOUBLE PRECISION NOT NULL;

-- CreateTable
CREATE TABLE "Transaction" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "type" "TransactionType" NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
