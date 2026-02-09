
CREATE TABLE Paquetes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Codigo VARCHAR(20) NOT NULL,
    FechaRegistro DATETIME DEFAULT GETDATE(),
    Cedula_Cliente VARCHAR(20) NOT NULL,
    Destino VARCHAR(100) NOT NULL,
    Peso DECIMAL(5,2) NOT NULL,
    Descripcion TEXT NOT NULL,
    Estado VARCHAR(30) DEFAULT 'En tránsito'
);

CREATE TABLE Entregas (
    Id INT PRIMARY KEY IDENTITY(1,1),
    PaqueteId INT NOT NULL,
    EstadoEntrega VARCHAR(20) NOT NULL,
    FotoUrl VARCHAR(255),
    FirmaCliente TEXT,
    FechaEntrega DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (PaqueteId) REFERENCES Paquetes(Id)
);
ALTER TABLE Entregas
ADD Observaciones TEXT;

SELECT * FROM Paquetes


SELECT * FROM Entregas

CREATE TABLE Rutas (
  Id INT PRIMARY KEY IDENTITY(1,1),
  PaqueteId INT NOT NULL,
  Mensajero VARCHAR(50),
  Vehiculo VARCHAR(50),
  RutaDescripcion TEXT,
  FechaAsignacion DATETIME DEFAULT GETDATE(),
  FOREIGN KEY (PaqueteId) REFERENCES Paquetes(Id)
);

SELECT * FROM Rutas
