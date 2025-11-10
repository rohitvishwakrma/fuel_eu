-- migrations/001_create_tables.sql

CREATE TABLE routes (
  id SERIAL PRIMARY KEY,
  route_id TEXT UNIQUE NOT NULL,
  vessel_type TEXT NOT NULL,
  fuel_type TEXT NOT NULL,
  year INT NOT NULL,
  ghg_intensity NUMERIC(8,4) NOT NULL,
  fuel_consumption_t NUMERIC(12,3) NOT NULL,
  distance_km NUMERIC(12,3) NOT NULL,
  total_emissions_t NUMERIC(12,3) NOT NULL,
  is_baseline BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE ship_compliance (
  id SERIAL PRIMARY KEY,
  ship_id TEXT NOT NULL,
  year INT NOT NULL,
  cb_gco2eq NUMERIC(20,4) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  UNIQUE(ship_id, year)
);

CREATE TABLE bank_entries (
  id SERIAL PRIMARY KEY,
  ship_id TEXT NOT NULL,
  year INT NOT NULL,
  amount_gco2eq NUMERIC(20,4) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE pools (
  id SERIAL PRIMARY KEY,
  year INT NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE pool_members (
  id SERIAL PRIMARY KEY,
  pool_id INT REFERENCES pools(id),
  ship_id TEXT NOT NULL,
  cb_before NUMERIC(20,4) NOT NULL,
  cb_after NUMERIC(20,4) NOT NULL
);