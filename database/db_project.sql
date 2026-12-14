-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.0.30 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.1.0.6537
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for healthpulse
CREATE DATABASE IF NOT EXISTS `healthpulse` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `healthpulse`;

-- Dumping structure for table healthpulse.barangays
CREATE TABLE IF NOT EXISTS `barangays` (
  `barangay_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `zone_count` int NOT NULL DEFAULT '1',
  PRIMARY KEY (`barangay_id`),
  UNIQUE KEY `uq_barangays_name` (`name`),
  CONSTRAINT `chk_barangays_zone_count` CHECK ((`zone_count` > 0))
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table healthpulse.barangays: ~5 rows (approximately)
INSERT INTO `barangays` (`barangay_id`, `name`, `zone_count`) VALUES
	(1, 'San Isidro', 1),
	(2, 'Santa Maria', 1),
	(3, 'San Roque', 1),
	(4, 'Burabod', 1),
	(5, 'Dahilig', 1);

-- Dumping structure for table healthpulse.consultations
CREATE TABLE IF NOT EXISTS `consultations` (
  `consult_id` int NOT NULL AUTO_INCREMENT,
  `patient_id` int NOT NULL,
  `barangay_id` int NOT NULL,
  `consult_date` date NOT NULL,
  `diagnosis` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `attendant_bhw` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('Completed','Follow-up') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Completed',
  PRIMARY KEY (`consult_id`),
  KEY `fk_consultations_patient` (`patient_id`),
  KEY `fk_consultations_barangay` (`barangay_id`),
  CONSTRAINT `fk_consultations_barangay` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_consultations_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`patient_id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table healthpulse.consultations: ~0 rows (approximately)

-- Dumping structure for table healthpulse.patients
CREATE TABLE IF NOT EXISTS `patients` (
  `patient_id` int NOT NULL AUTO_INCREMENT,
  `barangay_id` int NOT NULL,
  `first_name` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_name` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `age` int NOT NULL,
  `bio_sex` enum('Male','Female') COLLATE utf8mb4_unicode_ci NOT NULL,
  `contact_no` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`patient_id`),
  KEY `fk_patients_barangay` (`barangay_id`),
  CONSTRAINT `fk_patients_barangay` FOREIGN KEY (`barangay_id`) REFERENCES `barangays` (`barangay_id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `chk_patients_age` CHECK ((`age` >= 0))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table healthpulse.patients: ~0 rows (approximately)

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
