-- ========================================================
-- SUARA SISWA - MySQL Database Schema for hPanel Deployment
-- ========================================================

CREATE DATABASE IF NOT EXISTS `suara_siswa_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `suara_siswa_db`;

-- 1. School Info Table
CREATE TABLE IF NOT EXISTS `school_info` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `school_name` VARCHAR(255) NOT NULL,
  `address` TEXT NOT NULL,
  `logo_url` TEXT NOT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO `school_info` (`id`, `school_name`, `address`, `logo_url`) VALUES
(1, 'SMA Negeri 1 Teladan', 'Jl. Pendidikan Raya No. 45, Kota Pelajar', '/assets/aistudio/image_4890f6e1.png')
ON DUPLICATE KEY UPDATE `school_name`=VALUES(`school_name`);

-- 2. Aspirations Table
CREATE TABLE IF NOT EXISTS `aspirations` (
  `id` VARCHAR(50) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `description` TEXT NOT NULL,
  `author_name` VARCHAR(100) NOT NULL,
  `author_class` VARCHAR(50) NOT NULL,
  `is_anonymous` TINYINT(1) DEFAULT 0,
  `photo_url` TEXT DEFAULT NULL,
  `status` VARCHAR(50) DEFAULT 'Menunggu',
  `votes` INT DEFAULT 1,
  `is_hidden` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Status History Table
CREATE TABLE IF NOT EXISTS `status_history` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `aspiration_id` VARCHAR(50) NOT NULL,
  `status` VARCHAR(50) NOT NULL,
  `note` TEXT NOT NULL,
  `updated_by` VARCHAR(100) NOT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`aspiration_id`) REFERENCES `aspirations`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Comments Table
CREATE TABLE IF NOT EXISTS `comments` (
  `id` VARCHAR(50) PRIMARY KEY,
  `aspiration_id` VARCHAR(50) NOT NULL,
  `author` VARCHAR(100) NOT NULL,
  `role` VARCHAR(50) NOT NULL,
  `content` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`aspiration_id`) REFERENCES `aspirations`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Official Responses Table
CREATE TABLE IF NOT EXISTS `official_responses` (
  `aspiration_id` VARCHAR(50) PRIMARY KEY,
  `responder_name` VARCHAR(100) NOT NULL,
  `responder_role` VARCHAR(50) NOT NULL,
  `content` TEXT NOT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`aspiration_id`) REFERENCES `aspirations`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Announcements Table
CREATE TABLE IF NOT EXISTS `announcements` (
  `id` VARCHAR(50) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `content` TEXT NOT NULL,
  `author` VARCHAR(100) NOT NULL,
  `date` DATE NOT NULL,
  `priority` VARCHAR(20) DEFAULT 'info'
) ENGINE=InnoDB;

-- 7. Polls Table
CREATE TABLE IF NOT EXISTS `polls` (
  `id` VARCHAR(50) PRIMARY KEY,
  `question` TEXT NOT NULL,
  `total_votes` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `end_date` DATETIME NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `poll_options` (
  `id` VARCHAR(50) PRIMARY KEY,
  `poll_id` VARCHAR(50) NOT NULL,
  `text` VARCHAR(255) NOT NULL,
  `votes` INT DEFAULT 0,
  FOREIGN KEY (`poll_id`) REFERENCES `polls`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Users / Staff Accounts Table (Admin OSIS, Petugas OSIS, Pembina OSIS)
CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(50) PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `role` ENUM('admin', 'petugas', 'pembina') NOT NULL DEFAULT 'petugas',
  `division` VARCHAR(120) DEFAULT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO `users` (`id`, `username`, `password_hash`, `name`, `role`, `division`, `is_active`) VALUES
('USR-ADMIN-1', 'admin', 'osis2026', 'Rivaldi (Admin OSIS)', 'admin', 'Ketua / Admin Utama OSIS', 1),
('USR-PEMBINA-1', 'pembina', 'guru2026', 'Bapak Drs. H. Sutrisno, M.Pd', 'pembina', 'Pembina OSIS & Kesiswaan', 1),
('USR-PETUGAS-1', 'petugas', 'petugas2026', 'Nabila (Petugas OSIS)', 'petugas', 'Sekbid Aspirasi & Humas', 1),
('USR-PETUGAS-2', 'petugas2', 'petugas2026', 'Dika Pratama (Petugas OSIS)', 'petugas', 'Sekbid Sarana & Prasarana', 1)
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- 9. Reports to Pembina Table
CREATE TABLE IF NOT EXISTS `reports_to_pembina` (
  `id` VARCHAR(50) PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `summary` TEXT NOT NULL,
  `sent_by` VARCHAR(150) NOT NULL,
  `sent_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `total_aspirations` INT NOT NULL DEFAULT 0,
  `completed_count` INT NOT NULL DEFAULT 0,
  `in_progress_count` INT NOT NULL DEFAULT 0,
  `pending_count` INT NOT NULL DEFAULT 0,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB;

