INSERT INTO Salla VALUES
(1, 'Salla e Konferencave', 40),
(2, 'Laboratori i TIK-ut', 30),
(3, 'Salla e Sportit', 80),
(4, 'Salla e Muzikës', 35),
(5, 'Salla e aktiviteteve', 50),
(6, 'Laboratori i Fizikës', 28),
(7, 'Laboratori i Kimisë', 24),
(8, 'Salla e mbledhjeve', 20),
(9, 'Salla e trajnimeve', 32),
(10, 'Salla e mediave', 18);

INSERT INTO Perdorues VALUES
(1, 'Mesuesi 1', 'Mesues', 'mesues1@example.com'),
(2, 'Mesuesi 2', 'Mesues', 'mesues2@example.com'),
(3, 'Administratori', 'Administrator', 'admin@example.com'),
(4, 'Kryetari i Klubit', 'Klubist', 'klubi@example.com'),
(5, 'Koordinatori i aktiviteteve', 'Staf', 'aktivitetet@example.com');

INSERT INTO Pajisje VALUES
(1, 'Projektor'),
(2, 'Laptop'),
(3, 'Tavolina'),
(4, 'Mikrofon'),
(5, 'Tabela interaktive');

INSERT INTO Rezervim VALUES
(1, 1, 1, '2027-01-12', '09:00:00', '10:30:00', 'Miratuar'),
(2, 2, 2, '2027-01-13', '11:00:00', '12:00:00', 'Ne pritje'),
(3, 3, 3, '2027-01-14', '13:00:00', '14:30:00', 'Miratuar'),
(4, 4, 4, '2027-01-15', '10:00:00', '11:00:00', 'Anuluar'),
(5, 5, 5, '2027-01-16', '12:00:00', '13:00:00', 'Miratuar');

INSERT INTO Salla_Pajisje VALUES
(1, 1), (1, 4), (2, 1), (2, 2), (3, 3),
(4, 4), (5, 3), (5, 5), (2, 5), (1, 2);
