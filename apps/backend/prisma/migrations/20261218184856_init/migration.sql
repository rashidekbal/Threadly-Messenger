-- CreateTable
CREATE TABLE `user` (
    `customerId` VARCHAR(255) NOT NULL,
    `userid` VARCHAR(255) NULL,
    `username` VARCHAR(255) NULL,
    `profile` VARCHAR(191) NULL,
    `email` VARCHAR(255) NULL,
    `profileVersion` INTEGER NOT NULL DEFAULT 1,
    `userIdVersion` INTEGER NOT NULL DEFAULT 1,
    `usernameVersion` INTEGER NOT NULL DEFAULT 1,
    `createdAt` BIGINT NOT NULL,
    `latitude` DOUBLE NULL,
    `longitude` DOUBLE NULL,

    UNIQUE INDEX `user_userid_key`(`userid`),
    UNIQUE INDEX `user_email_key`(`email`),
    INDEX `user_customerId_userid_username_idx`(`customerId`, `userid`, `username`),
    UNIQUE INDEX `user_customerId_userid_email_key`(`customerId`, `userid`, `email`),
    PRIMARY KEY (`customerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `auth` (
    `aid` INTEGER NOT NULL AUTO_INCREMENT,
    `customerId` VARCHAR(255) NOT NULL,
    `userid` VARCHAR(255) NULL,
    `email` VARCHAR(255) NULL,
    `googleClientId` VARCHAR(255) NULL,
    `facebookClientId` VARCHAR(255) NULL,
    `authProvider` ENUM('DIRECT', 'GOOGLE', 'FACEBOOK') NOT NULL DEFAULT 'DIRECT',
    `registrationState` ENUM('PENDING', 'COMPLETED') NOT NULL DEFAULT 'PENDING',
    `registrationCompletionDate` BIGINT NULL,

    UNIQUE INDEX `auth_customerId_key`(`customerId`),
    UNIQUE INDEX `auth_userid_key`(`userid`),
    UNIQUE INDEX `auth_email_key`(`email`),
    UNIQUE INDEX `auth_googleClientId_key`(`googleClientId`),
    UNIQUE INDEX `auth_facebookClientId_key`(`facebookClientId`),
    PRIMARY KEY (`aid`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `auth` ADD CONSTRAINT `auth_customerId_userid_email_fkey` FOREIGN KEY (`customerId`, `userid`, `email`) REFERENCES `user`(`customerId`, `userid`, `email`) ON DELETE RESTRICT ON UPDATE CASCADE;
