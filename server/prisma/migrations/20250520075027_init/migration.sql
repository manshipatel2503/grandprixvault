-- CreateTable
CREATE TABLE "season" (
    "year" INTEGER NOT NULL,
    "champion_id" TEXT NOT NULL,
    "champion_points" INTEGER NOT NULL,
    "champion_wins" INTEGER NOT NULL,
    "constructor_id" TEXT NOT NULL,

    CONSTRAINT "season_pkey" PRIMARY KEY ("year")
);

-- CreateTable
CREATE TABLE "driver" (
    "driver_id" TEXT NOT NULL,
    "given_name" TEXT NOT NULL,
    "family_name" TEXT NOT NULL,
    "permanent_number" INTEGER NOT NULL,
    "code" VARCHAR(3) NOT NULL,
    "nationality" TEXT NOT NULL,
    "date_of_birth" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "driver_pkey" PRIMARY KEY ("driver_id")
);

-- CreateTable
CREATE TABLE "constructor" (
    "constructor_id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "nationality" TEXT NOT NULL,

    CONSTRAINT "constructor_pkey" PRIMARY KEY ("constructor_id")
);

-- CreateTable
CREATE TABLE "result" (
    "result_id" SERIAL NOT NULL,
    "race_id" TEXT NOT NULL,
    "driver_id" TEXT NOT NULL,
    "constructor_id" TEXT NOT NULL,
    "round" INTEGER NOT NULL,
    "grid" INTEGER NOT NULL,
    "laps" INTEGER NOT NULL,
    "time" TEXT NOT NULL,
    "points" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "result_pkey" PRIMARY KEY ("result_id")
);

-- CreateTable
CREATE TABLE "race" (
    "race_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "circuit_id" TEXT NOT NULL,
    "season_id" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "url" TEXT NOT NULL,

    CONSTRAINT "race_pkey" PRIMARY KEY ("race_id")
);

-- CreateTable
CREATE TABLE "circuit" (
    "circuit_id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "circuit_pkey" PRIMARY KEY ("circuit_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "result_race_id_driver_id_key" ON "result"("race_id", "driver_id");

-- AddForeignKey
ALTER TABLE "season" ADD CONSTRAINT "season_champion_id_fkey" FOREIGN KEY ("champion_id") REFERENCES "driver"("driver_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "season" ADD CONSTRAINT "season_constructor_id_fkey" FOREIGN KEY ("constructor_id") REFERENCES "constructor"("constructor_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "result" ADD CONSTRAINT "result_race_id_fkey" FOREIGN KEY ("race_id") REFERENCES "race"("race_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "result" ADD CONSTRAINT "result_driver_id_fkey" FOREIGN KEY ("driver_id") REFERENCES "driver"("driver_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "result" ADD CONSTRAINT "result_constructor_id_fkey" FOREIGN KEY ("constructor_id") REFERENCES "constructor"("constructor_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "race" ADD CONSTRAINT "race_season_id_fkey" FOREIGN KEY ("season_id") REFERENCES "season"("year") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "race" ADD CONSTRAINT "race_circuit_id_fkey" FOREIGN KEY ("circuit_id") REFERENCES "circuit"("circuit_id") ON DELETE RESTRICT ON UPDATE CASCADE;
