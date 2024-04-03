-- CreateTable
CREATE TABLE `Points` (
    `id` VARCHAR(191) NOT NULL,
    `quantity` VARCHAR(191) NOT NULL,
    `reason` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `owner` VARCHAR(191) NOT NULL,
    `create_by` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Invite` (
    `id` VARCHAR(191) NOT NULL,
    `code` VARCHAR(191) NULL,
    `create_by` VARCHAR(191) NOT NULL,
    `update_by` VARCHAR(191) NULL,
    `create_at` DATETIME(3) NOT NULL,
    `update_at` DATETIME(3) NULL,
    `used` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Follow` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `follower` VARCHAR(191) NOT NULL,
    `following` VARCHAR(191) NOT NULL,
    `following_id` VARCHAR(191) NOT NULL,
    `following_profile` VARCHAR(191) NOT NULL,
    `follower_id` VARCHAR(191) NOT NULL,
    `follower_profile` VARCHAR(191) NOT NULL,
    `price` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `global_id` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Follow_digest_key`(`digest`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `RepostAccess` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `access_id` VARCHAR(191) NOT NULL,
    `repost_id` VARCHAR(191) NOT NULL,
    `repost_pool_id` VARCHAR(191) NOT NULL,
    `repost_digest` VARCHAR(191) NOT NULL,
    `transaction_digest` VARCHAR(191) NOT NULL,
    `repost_profile_id` VARCHAR(191) NOT NULL,
    `price` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `RepostAccess_digest_key`(`digest`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ReplyAccess` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `access_id` VARCHAR(191) NOT NULL,
    `reply_id` VARCHAR(191) NOT NULL,
    `reply_pool_id` VARCHAR(191) NOT NULL,
    `reply_digest` VARCHAR(191) NOT NULL,
    `transaction_digest` VARCHAR(191) NOT NULL,
    `reply_profile_id` VARCHAR(191) NOT NULL,
    `price` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `ReplyAccess_digest_key`(`digest`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Access` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `access_id` VARCHAR(191) NOT NULL,
    `transaction_id` VARCHAR(191) NOT NULL,
    `pool_id` VARCHAR(191) NOT NULL,
    `transaction_digest` VARCHAR(191) NOT NULL,
    `profile_id` VARCHAR(191) NOT NULL,
    `price` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Access_digest_key`(`digest`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Repost` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `transaction_digest` VARCHAR(191) NOT NULL,
    `public_content` TEXT NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `profile_id` VARCHAR(191) NOT NULL,
    `repost_id` VARCHAR(191) NOT NULL,
    `pool_id` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `repost_post_id` VARCHAR(191) NOT NULL,
    `transaction_post_id` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Repost_digest_key`(`digest`),
    UNIQUE INDEX `Repost_repost_id_key`(`repost_id`),
    UNIQUE INDEX `Repost_pool_id_key`(`pool_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Reply` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `transaction_digest` VARCHAR(191) NOT NULL,
    `public_content` TEXT NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `profile_id` VARCHAR(191) NOT NULL,
    `reply_id` VARCHAR(191) NOT NULL,
    `pool_id` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `reply_post_id` VARCHAR(191) NOT NULL,
    `transaction_post_id` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Reply_digest_key`(`digest`),
    UNIQUE INDEX `Reply_reply_id_key`(`reply_id`),
    UNIQUE INDEX `Reply_pool_id_key`(`pool_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Transaction` (
    `id` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `summary` TEXT NULL,
    `public_content` TEXT NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `profile_id` VARCHAR(191) NOT NULL,
    `transaction_id` VARCHAR(191) NOT NULL,
    `pool_id` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `post_id` VARCHAR(191) NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Transaction_digest_key`(`digest`),
    UNIQUE INDEX `Transaction_transaction_id_key`(`transaction_id`),
    UNIQUE INDEX `Transaction_pool_id_key`(`pool_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Profile` (
    `id` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `digest` VARCHAR(191) NOT NULL,
    `profile_id` VARCHAR(191) NOT NULL,
    `profile_pool_id` VARCHAR(191) NOT NULL,
    `profile_meta_id` VARCHAR(191) NOT NULL,
    `global_id` VARCHAR(191) NOT NULL,
    `package_id` VARCHAR(191) NOT NULL,
    `interval_id` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Profile_address_key`(`address`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Account` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `bio` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `emailVerified` BOOLEAN NULL,
    `image` VARCHAR(191) NULL,
    `type` VARCHAR(191) NULL,
    `provider` VARCHAR(191) NOT NULL,
    `oauth_token` VARCHAR(191) NULL,
    `oauth_token_secret` VARCHAR(191) NULL,
    `providerAccountId` VARCHAR(191) NOT NULL,
    `refresh_token` TEXT NULL,
    `access_token` TEXT NULL,
    `expires_at` INTEGER NULL,
    `token_type` VARCHAR(191) NULL,
    `scope` VARCHAR(191) NULL,
    `id_token` TEXT NULL,
    `session_state` VARCHAR(191) NULL,
    `address` VARCHAR(191) NOT NULL,
    `create_at` DATETIME(3) NOT NULL,
    `profile` TEXT NULL,
    `no_of_followers` VARCHAR(191) NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT true,

    UNIQUE INDEX `Account_providerAccountId_provider_address_status_key`(`providerAccountId`, `provider`, `address`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
