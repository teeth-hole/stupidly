-- Social accounts retain NULL credentials.
ALTER TABLE `users`
  ADD COLUMN `username` VARCHAR(64) NULL,
  ADD COLUMN `passwordHash` VARCHAR(191) NULL;

CREATE UNIQUE INDEX `users_username_key` ON `users`(`username`);
