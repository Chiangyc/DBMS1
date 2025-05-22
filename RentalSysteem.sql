-- 建議先切換資料庫
CREATE DATABASE IF NOT EXISTS RentalSystem;
USE RentalSystem;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS Announcement;
CREATE TABLE Announcement (
  announcement_ID int NOT NULL AUTO_INCREMENT,
  title varchar(255) DEFAULT NULL,
  room_ID int DEFAULT NULL,
  date date DEFAULT NULL,
  content text,
  category varchar(255) DEFAULT NULL,
  landlord_ID int DEFAULT NULL,
  PRIMARY KEY (announcement_ID),
  KEY landlord_ID (landlord_ID),
  KEY announcement_ibfk_1 (room_ID),
  CONSTRAINT announcement_ibfk_1 FOREIGN KEY (room_ID) REFERENCES Room (room_ID) ON DELETE CASCADE,
  CONSTRAINT announcement_ibfk_2 FOREIGN KEY (landlord_ID) REFERENCES Landlord (landlord_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

DROP TABLE IF EXISTS Expense;
CREATE TABLE Expense (
  room_ID int NOT NULL,
  date date NOT NULL,
  electricity_fees int DEFAULT NULL,
  water_fees int DEFAULT NULL,
  rental_expense int DEFAULT NULL,
  PRIMARY KEY (room_ID, date),
  CONSTRAINT expense_ibfk_1 FOREIGN KEY (room_ID) REFERENCES Room (room_ID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

DROP TABLE IF EXISTS Landlord;
CREATE TABLE Landlord (
  landlord_ID int NOT NULL AUTO_INCREMENT,
  landlord_name varchar(255) NOT NULL,
  password varchar(255) NOT NULL,
  landlord_email varchar(255) NOT NULL,
  landlord_telephone varchar(20) DEFAULT NULL,
  PRIMARY KEY (landlord_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

DROP TABLE IF EXISTS Maintenance;
CREATE TABLE Maintenance (
  maintenance_ID int NOT NULL AUTO_INCREMENT,
  item varchar(255) DEFAULT NULL,
  description varchar(255) DEFAULT NULL,
  date date DEFAULT NULL,
  status tinyint(1) DEFAULT NULL,
  room_ID int DEFAULT NULL,
  tenant_ID int DEFAULT NULL,
  reply text,
  PRIMARY KEY (maintenance_ID),
  KEY tenant_ID (tenant_ID),
  KEY maintenance_ibfk_1 (room_ID),
  CONSTRAINT maintenance_ibfk_1 FOREIGN KEY (room_ID) REFERENCES Room (room_ID) ON DELETE CASCADE,
  CONSTRAINT maintenance_ibfk_2 FOREIGN KEY (tenant_ID) REFERENCES Tenant (tenant_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

DROP TABLE IF EXISTS Property;
CREATE TABLE Property (
  property_ID int NOT NULL AUTO_INCREMENT,
  size decimal(10,2) DEFAULT NULL,
  type varchar(255) DEFAULT NULL,
  address varchar(255) DEFAULT NULL,
  status int DEFAULT NULL,
  Has_Shared_Wifi tinyint(1) DEFAULT NULL,
  Has_Shared_laundry tinyint(1) DEFAULT NULL,
  Has_Shared_fridge tinyint(1) DEFAULT NULL,
  Has_Shared_TV tinyint(1) DEFAULT NULL,
  landlord_ID int DEFAULT NULL,
  PRIMARY KEY (property_ID),
  KEY landlord_ID (landlord_ID),
  CONSTRAINT property_ibfk_1 FOREIGN KEY (landlord_ID) REFERENCES Landlord (landlord_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

DROP TABLE IF EXISTS Room;
CREATE TABLE Room (
  room_ID int NOT NULL AUTO_INCREMENT,
  size decimal(10,2) DEFAULT NULL,
  type varchar(255) DEFAULT NULL,
  status tinyint(1) DEFAULT NULL,
  rent_date date DEFAULT NULL,
  rent_price int DEFAULT NULL,
  individual_Wifi tinyint(1) DEFAULT NULL,
  individual_laundry tinyint(1) DEFAULT NULL,
  individual_fridge tinyint(1) DEFAULT NULL,
  individual_TV tinyint(1) DEFAULT NULL,
  tenant_ID int DEFAULT NULL,
  property_ID int DEFAULT NULL,
  PRIMARY KEY (room_ID),
  KEY tenant_ID (tenant_ID),
  KEY room_ibfk_2 (property_ID),
  CONSTRAINT room_ibfk_1 FOREIGN KEY (tenant_ID) REFERENCES Tenant (tenant_ID),
  CONSTRAINT room_ibfk_2 FOREIGN KEY (property_ID) REFERENCES Property (property_ID) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

DROP TABLE IF EXISTS Tenant;
CREATE TABLE Tenant (
  tenant_ID int NOT NULL AUTO_INCREMENT,
  tenant_name varchar(255) NOT NULL,
  password varchar(255) NOT NULL,
  tenant_email varchar(255) NOT NULL,
  tenant_telephone varchar(20) DEFAULT NULL,
  PRIMARY KEY (tenant_ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = 1;
