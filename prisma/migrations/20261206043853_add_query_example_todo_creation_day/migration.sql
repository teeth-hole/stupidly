-- AlterTable
ALTER TABLE `query_example_todos` ADD COLUMN `createdOn` DATE NULL;

-- CreateIndex
CREATE INDEX `query_example_todos_createdOn_idx` ON `query_example_todos`(`createdOn`);
