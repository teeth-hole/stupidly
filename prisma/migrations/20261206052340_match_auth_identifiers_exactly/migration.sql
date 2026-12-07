-- Provider IDs and session tokens are opaque identifiers.
ALTER TABLE `accounts` MODIFY `providerAccountId` VARCHAR(191) COLLATE utf8mb4_0900_bin NOT NULL;
ALTER TABLE `sessions` MODIFY `sessionToken` VARCHAR(191) COLLATE utf8mb4_0900_bin NOT NULL;
