/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `Perfil` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `Perfil` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Perfil" ADD COLUMN     "slug" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Perfil_slug_key" ON "Perfil"("slug");
