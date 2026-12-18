CREATE TABLE Salla (
  id INT PRIMARY KEY,
  emri VARCHAR(50) NOT NULL UNIQUE,
  kapaciteti INT NOT NULL CHECK (kapaciteti > 0)
);

CREATE TABLE Perdorues (
  id INT PRIMARY KEY,
  emri VARCHAR(60) NOT NULL,
  roli VARCHAR(20) NOT NULL DEFAULT 'Mesues',
  email VARCHAR(100) UNIQUE
);

CREATE TABLE Pajisje (
  id INT PRIMARY KEY,
  emri VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE Rezervim (
  id INT PRIMARY KEY,
  salla_id INT NOT NULL,
  perdorues_id INT NOT NULL,
  data DATE NOT NULL,
  ora_fillimi TIME NOT NULL,
  ora_mbarimi TIME NOT NULL,
  statusi VARCHAR(20) NOT NULL DEFAULT 'Ne pritje',
  FOREIGN KEY (salla_id) REFERENCES Salla(id),
  FOREIGN KEY (perdorues_id) REFERENCES Perdorues(id),
  CHECK (ora_mbarimi > ora_fillimi)
);

CREATE TABLE Salla_Pajisje (
  salla_id INT NOT NULL,
  pajisje_id INT NOT NULL,
  PRIMARY KEY (salla_id, pajisje_id),
  FOREIGN KEY (salla_id) REFERENCES Salla(id),
  FOREIGN KEY (pajisje_id) REFERENCES Pajisje(id)
);
