Create Database Notary_System

GO
USE Notary_System

CREATE TABLE Clients (
ClientID INT PRIMARY KEY IDENTITY(1,1),
FullName VARCHAR(50),
Phone VARCHAR(30),
Address VARCHAR(30)
)

CREATE TABLE Documents (
DocumentID INT PRIMARY KEY IDENTITY(1,1),
ClientID INT,
DocumentType VARCHAR(50),
Description VARCHAR(30),
Status VARCHAR(20),
DateSubmitted DATE,

FOREIGN KEY (ClientID) REFERENCES Clients(ClientID)
)

CREATE TABLE NotaryServices
(
ServiceID INT PRIMARY KEY IDENTITY(1,1),
DocumentID INT,
ServiceDate DATE,
Fee DECIMAL(10,2),

FOREIGN KEY (DocumentID) REFERENCES Documents(DocumentID),
)

--INSERT RECORDS

INSERT INTO Clients (FullName, Phone, Address)
VALUES ('Mohamed Nur','345678','Hodan')

INSERT INTO Documents (ClientID, DocumentType, Description, Status, DateSubmitted)
VALUES (1,'Birth Certificate','Birth record','Approved','2026-06-17')

INSERT INTO NotaryServices (DocumentID, ServiceDate, Fee)
VALUES (1,'2026-06-17',50)


Select * from Clients
Select * from Documents
Select * from NotaryServices

