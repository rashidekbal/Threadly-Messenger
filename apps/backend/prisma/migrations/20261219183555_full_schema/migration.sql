-- AlterTable
ALTER TABLE `auth` ADD COLUMN `lastLoginAt` VARCHAR(191) NULL,
    ADD COLUMN `recoveryEmail` VARCHAR(255) NULL,
    ADD COLUMN `twoFaEnabled` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `twoFaPinHash` VARCHAR(255) NULL;

-- AlterTable
ALTER TABLE `user` ADD COLUMN `bio` TEXT NULL,
    ADD COLUMN `lastSeenAt` VARCHAR(191) NULL,
    ADD COLUMN `qrToken` VARCHAR(255) NULL,
    MODIFY `profile` TEXT NULL;

-- CreateTable
CREATE TABLE `UserSession` (
    `sessionId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `deviceName` VARCHAR(255) NULL,
    `platform` ENUM('ANDROID', 'IOS', 'WEB', 'DESKTOP') NOT NULL DEFAULT 'ANDROID',
    `approxLocation` VARCHAR(255) NULL,
    `fcmToken` TEXT NULL,
    `isPrimary` BOOLEAN NOT NULL DEFAULT false,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `lastActiveAt` VARCHAR(191) NOT NULL,
    `createdAt` VARCHAR(191) NOT NULL,
    `revokedAt` VARCHAR(191) NULL,

    INDEX `UserSession_customerId_isActive_idx`(`customerId`, `isActive`),
    PRIMARY KEY (`sessionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Passkey` (
    `passkeyId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `credentialId` TEXT NOT NULL,
    `publicKey` TEXT NOT NULL,
    `deviceLabel` VARCHAR(255) NULL,
    `createdAt` VARCHAR(191) NOT NULL,
    `lastUsedAt` VARCHAR(191) NULL,

    INDEX `Passkey_customerId_idx`(`customerId`),
    PRIMARY KEY (`passkeyId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserIdentityKey` (
    `keyId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `identityPublicKey` TEXT NOT NULL,
    `safetyFingerprint` VARCHAR(60) NOT NULL,
    `keyVersion` INTEGER NOT NULL DEFAULT 1,
    `updatedAt` VARCHAR(191) NOT NULL,

    INDEX `UserIdentityKey_customerId_idx`(`customerId`),
    PRIMARY KEY (`keyId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PrivacySetting` (
    `customerId` VARCHAR(255) NOT NULL,
    `lastSeenVisibility` ENUM('EVERYONE', 'CONNECTIONS', 'SELECTED', 'NOBODY') NOT NULL DEFAULT 'CONNECTIONS',
    `onlineVisibility` ENUM('EVERYONE', 'SAME_AS_LAST_SEEN') NOT NULL DEFAULT 'SAME_AS_LAST_SEEN',
    `profilePhotoVisibility` ENUM('PUBLIC', 'CONNECTIONS', 'CLOSE_FRIENDS', 'SELECTED', 'EXCEPT') NOT NULL DEFAULT 'CONNECTIONS',
    `aboutVisibility` ENUM('PUBLIC', 'CONNECTIONS', 'CLOSE_FRIENDS', 'SELECTED', 'EXCEPT') NOT NULL DEFAULT 'CONNECTIONS',
    `readReceiptsEnabled` BOOLEAN NOT NULL DEFAULT true,
    `discoverVisibility` ENUM('NOBODY', 'SECOND_DEGREE', 'THIRD_DEGREE', 'BOTH') NOT NULL DEFAULT 'BOTH',
    `allowExactUserIdLookup` BOOLEAN NOT NULL DEFAULT true,
    `allowNearbyDiscovery` BOOLEAN NOT NULL DEFAULT false,
    `showMutualConnections` BOOLEAN NOT NULL DEFAULT true,
    `messagePrivacy` ENUM('CONNECTIONS', 'ANYONE') NOT NULL DEFAULT 'CONNECTIONS',
    `storyReplyPrivacy` ENUM('EVERYONE', 'CONNECTIONS', 'NO_ONE') NOT NULL DEFAULT 'CONNECTIONS',
    `showConnectOnPublicStory` BOOLEAN NOT NULL DEFAULT true,
    `groupAddPrivacy` ENUM('ANYONE', 'CONNECTIONS') NOT NULL DEFAULT 'CONNECTIONS',
    `groupJoinApprovalMode` ENUM('AUTO_APPROVE', 'REQUIRES_APPROVAL') NOT NULL DEFAULT 'REQUIRES_APPROVAL',
    `silenceUnknownCallers` BOOLEAN NOT NULL DEFAULT false,
    `securityAlertsEnabled` BOOLEAN NOT NULL DEFAULT true,
    `defaultDisappearingSec` INTEGER NOT NULL DEFAULT 0,
    `appLockEnabled` BOOLEAN NOT NULL DEFAULT false,
    `appLockTimeout` ENUM('IMMEDIATE', 'AFTER_1M', 'AFTER_30M') NOT NULL DEFAULT 'IMMEDIATE',
    `chatLockSecretCodeHash` VARCHAR(255) NULL,

    PRIMARY KEY (`customerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PrivacyAudienceOverride` (
    `overrideId` VARCHAR(255) NOT NULL,
    `ownerId` VARCHAR(255) NOT NULL,
    `targetId` VARCHAR(255) NOT NULL,
    `scope` ENUM('PROFILE_PHOTO', 'ABOUT', 'LAST_SEEN', 'STORY') NOT NULL,
    `ruleType` ENUM('INCLUDE', 'EXCLUDE', 'CLOSE_FRIEND') NOT NULL,

    INDEX `PrivacyAudienceOverride_targetId_idx`(`targetId`),
    UNIQUE INDEX `PrivacyAudienceOverride_ownerId_targetId_scope_key`(`ownerId`, `targetId`, `scope`),
    PRIMARY KEY (`overrideId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BlockedUser` (
    `blockId` VARCHAR(255) NOT NULL,
    `blockerId` VARCHAR(255) NOT NULL,
    `blockedId` VARCHAR(255) NOT NULL,
    `createdAt` VARCHAR(191) NOT NULL,

    INDEX `BlockedUser_blockedId_idx`(`blockedId`),
    UNIQUE INDEX `BlockedUser_blockerId_blockedId_key`(`blockerId`, `blockedId`),
    PRIMARY KEY (`blockId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Report` (
    `reportId` VARCHAR(255) NOT NULL,
    `reporterId` VARCHAR(255) NOT NULL,
    `reportedUserId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NULL,
    `reason` VARCHAR(255) NOT NULL,
    `details` TEXT NULL,
    `status` ENUM('OPEN', 'REVIEWED', 'RESOLVED') NOT NULL DEFAULT 'OPEN',
    `createdAt` VARCHAR(191) NOT NULL,

    INDEX `Report_reportedUserId_status_idx`(`reportedUserId`, `status`),
    INDEX `Report_reporterId_idx`(`reporterId`),
    PRIMARY KEY (`reportId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Connection` (
    `connectionId` VARCHAR(255) NOT NULL,
    `connectorId` VARCHAR(255) NOT NULL,
    `targetId` VARCHAR(255) NOT NULL,
    `status` ENUM('PENDING', 'ACCEPTED', 'IGNORED') NOT NULL DEFAULT 'PENDING',
    `introNote` TEXT NULL,
    `isCloseFriend` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` VARCHAR(191) NOT NULL,
    `updatedAt` VARCHAR(191) NOT NULL,

    INDEX `Connection_targetId_status_idx`(`targetId`, `status`),
    INDEX `Connection_connectorId_status_idx`(`connectorId`, `status`),
    UNIQUE INDEX `Connection_connectorId_targetId_key`(`connectorId`, `targetId`),
    PRIMARY KEY (`connectionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Group` (
    `groupId` VARCHAR(255) NOT NULL,
    `creatorId` VARCHAR(255) NOT NULL,
    `groupName` VARCHAR(255) NOT NULL,
    `description` TEXT NULL,
    `profile` TEXT NULL,
    `approveNewMembers` BOOLEAN NOT NULL DEFAULT false,
    `disappearingTimerSec` INTEGER NOT NULL DEFAULT 0,
    `createdAt` VARCHAR(191) NOT NULL,

    INDEX `Group_creatorId_idx`(`creatorId`),
    PRIMARY KEY (`groupId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GroupParticipant` (
    `groupId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `role` ENUM('OWNER', 'ADMIN', 'MEMBER') NOT NULL DEFAULT 'MEMBER',
    `status` ENUM('ACTIVE', 'PENDING_APPROVAL', 'LEFT') NOT NULL DEFAULT 'ACTIVE',
    `isMuted` BOOLEAN NOT NULL DEFAULT false,
    `joinedAt` VARCHAR(191) NOT NULL,

    INDEX `GroupParticipant_customerId_status_idx`(`customerId`, `status`),
    PRIMARY KEY (`groupId`, `customerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GroupInviteLink` (
    `inviteId` VARCHAR(255) NOT NULL,
    `groupId` VARCHAR(255) NOT NULL,
    `createdBy` VARCHAR(255) NOT NULL,
    `code` VARCHAR(128) NOT NULL,
    `expiresAt` VARCHAR(191) NULL,
    `isRevoked` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `GroupInviteLink_code_key`(`code`),
    INDEX `GroupInviteLink_groupId_idx`(`groupId`),
    PRIMARY KEY (`inviteId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GroupJoinRequest` (
    `requestId` VARCHAR(255) NOT NULL,
    `groupId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `invitedBy` VARCHAR(255) NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `createdAt` VARCHAR(191) NOT NULL,
    `resolvedAt` VARCHAR(191) NULL,

    INDEX `GroupJoinRequest_groupId_status_idx`(`groupId`, `status`),
    UNIQUE INDEX `GroupJoinRequest_groupId_customerId_key`(`groupId`, `customerId`),
    PRIMARY KEY (`requestId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MessageGroup` (
    `messageGroupId` VARCHAR(255) NOT NULL,
    `type` ENUM('DIRECT', 'GROUP') NOT NULL,
    `userOneId` VARCHAR(255) NULL,
    `userTwoId` VARCHAR(255) NULL,
    `groupId` VARCHAR(255) NULL,
    `disappearingTimerSec` INTEGER NOT NULL DEFAULT 0,
    `createdAt` VARCHAR(191) NOT NULL,
    `lastUpdatedAt` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `MessageGroup_groupId_key`(`groupId`),
    INDEX `MessageGroup_lastUpdatedAt_idx`(`lastUpdatedAt`),
    UNIQUE INDEX `MessageGroup_userOneId_userTwoId_key`(`userOneId`, `userTwoId`),
    PRIMARY KEY (`messageGroupId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MessageMetadata` (
    `messageId` VARCHAR(255) NOT NULL,
    `messageGroupId` VARCHAR(255) NOT NULL,
    `replyToId` VARCHAR(255) NULL,
    `senderId` VARCHAR(255) NOT NULL,
    `receiverId` VARCHAR(255) NULL,
    `type` ENUM('TEXT', 'IMAGE', 'IMAGE_BATCH', 'VIDEO', 'AUDIO', 'DOCUMENT', 'CONTACT', 'LOCATION', 'POLL', 'SYSTEM') NOT NULL,
    `forwardCount` INTEGER NOT NULL DEFAULT 0,
    `revisions` INTEGER NOT NULL DEFAULT 0,
    `deliveryState` ENUM('SENDING', 'SENT', 'DELIVERED', 'READ', 'FAILED') NOT NULL DEFAULT 'SENDING',
    `isViewOnce` BOOLEAN NOT NULL DEFAULT false,
    `isOpened` BOOLEAN NOT NULL DEFAULT false,
    `isEdited` BOOLEAN NOT NULL DEFAULT false,
    `deletedForSender` BOOLEAN NOT NULL DEFAULT false,
    `deletedForReceiver` BOOLEAN NOT NULL DEFAULT false,
    `deletedForEveryone` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` VARCHAR(191) NOT NULL,
    `editedAt` VARCHAR(191) NULL,
    `expiresAt` VARCHAR(191) NULL,

    INDEX `MessageMetadata_messageGroupId_createdAt_idx`(`messageGroupId`, `createdAt`),
    INDEX `MessageMetadata_senderId_idx`(`senderId`),
    INDEX `MessageMetadata_expiresAt_idx`(`expiresAt`),
    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TextMessage` (
    `messageId` VARCHAR(255) NOT NULL,
    `content` TEXT NOT NULL,

    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ImageMessage` (
    `messageId` VARCHAR(255) NOT NULL,
    `contentUrl` TEXT NOT NULL,
    `caption` TEXT NULL,
    `format` VARCHAR(32) NULL,
    `dimension` VARCHAR(64) NULL,
    `sizeKb` INTEGER NULL,
    `isHd` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ImageBatchMetadata` (
    `batchId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `caption` TEXT NULL,
    `contentCount` INTEGER NOT NULL,

    UNIQUE INDEX `ImageBatchMetadata_messageId_key`(`messageId`),
    PRIMARY KEY (`batchId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BatchImage` (
    `imageId` VARCHAR(255) NOT NULL,
    `batchId` VARCHAR(255) NOT NULL,
    `contentUrl` TEXT NOT NULL,
    `format` VARCHAR(32) NULL,
    `dimension` VARCHAR(64) NULL,
    `sizeKb` INTEGER NULL,
    `isHd` BOOLEAN NOT NULL DEFAULT false,

    INDEX `BatchImage_batchId_idx`(`batchId`),
    PRIMARY KEY (`imageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VideoMessage` (
    `messageId` VARCHAR(255) NOT NULL,
    `contentUrl` TEXT NOT NULL,
    `thumbnailUrl` TEXT NULL,
    `caption` TEXT NULL,
    `format` VARCHAR(32) NULL,
    `durationSec` INTEGER NULL,
    `dimension` VARCHAR(64) NULL,
    `sizeKb` INTEGER NULL,
    `isHd` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AudioMessage` (
    `messageId` VARCHAR(255) NOT NULL,
    `contentUrl` TEXT NOT NULL,
    `format` VARCHAR(32) NULL,
    `durationSec` INTEGER NULL,
    `isVoice` BOOLEAN NOT NULL DEFAULT false,
    `sizeKb` INTEGER NULL,

    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DocumentMessage` (
    `messageId` VARCHAR(255) NOT NULL,
    `contentUrl` TEXT NOT NULL,
    `fileName` VARCHAR(255) NULL,
    `format` VARCHAR(32) NULL,
    `sizeKb` INTEGER NULL,

    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ContactMessage` (
    `messageId` VARCHAR(255) NOT NULL,
    `sharedCustomerId` VARCHAR(255) NULL,
    `displayName` VARCHAR(255) NOT NULL,
    `userid` VARCHAR(255) NULL,

    INDEX `ContactMessage_sharedCustomerId_idx`(`sharedCustomerId`),
    PRIMARY KEY (`messageId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LocationMessage` (
    `locationId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `latitude` DOUBLE NOT NULL,
    `longitude` DOUBLE NOT NULL,
    `label` VARCHAR(255) NULL,
    `isLive` BOOLEAN NOT NULL DEFAULT false,
    `liveDuration` ENUM('MIN_15', 'HOUR_1', 'HOUR_8') NULL,
    `expiresAt` VARCHAR(191) NULL,
    `updatedAt` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `LocationMessage_messageId_key`(`messageId`),
    PRIMARY KEY (`locationId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Poll` (
    `pollId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `question` TEXT NOT NULL,
    `allowMultiple` BOOLEAN NOT NULL DEFAULT false,
    `closesAt` VARCHAR(191) NULL,
    `createdAt` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Poll_messageId_key`(`messageId`),
    PRIMARY KEY (`pollId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PollOption` (
    `optionId` VARCHAR(255) NOT NULL,
    `pollId` VARCHAR(255) NOT NULL,
    `label` VARCHAR(255) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,

    INDEX `PollOption_pollId_sortOrder_idx`(`pollId`, `sortOrder`),
    PRIMARY KEY (`optionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PollVote` (
    `voteId` VARCHAR(255) NOT NULL,
    `pollId` VARCHAR(255) NOT NULL,
    `optionId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `votedAt` VARCHAR(191) NOT NULL,

    INDEX `PollVote_optionId_idx`(`optionId`),
    UNIQUE INDEX `PollVote_pollId_optionId_customerId_key`(`pollId`, `optionId`, `customerId`),
    PRIMARY KEY (`voteId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MessageReaction` (
    `reactionId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `reactionKey` VARCHAR(64) NOT NULL,
    `createdAt` VARCHAR(191) NOT NULL,

    INDEX `MessageReaction_customerId_idx`(`customerId`),
    UNIQUE INDEX `MessageReaction_messageId_customerId_reactionKey_key`(`messageId`, `customerId`, `reactionKey`),
    PRIMARY KEY (`reactionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MessageReceipt` (
    `receiptId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `deliveredAt` VARCHAR(191) NULL,
    `readAt` VARCHAR(191) NULL,

    INDEX `MessageReceipt_customerId_idx`(`customerId`),
    UNIQUE INDEX `MessageReceipt_messageId_customerId_key`(`messageId`, `customerId`),
    PRIMARY KEY (`receiptId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MessageRevision` (
    `revisionId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `content` TEXT NOT NULL,
    `revisionNumber` INTEGER NOT NULL,
    `editedAt` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `MessageRevision_messageId_revisionNumber_key`(`messageId`, `revisionNumber`),
    PRIMARY KEY (`revisionId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PinnedMessage` (
    `pinId` VARCHAR(255) NOT NULL,
    `messageGroupId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `pinnedBy` VARCHAR(255) NOT NULL,
    `pinnedAt` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `PinnedMessage_messageGroupId_messageId_key`(`messageGroupId`, `messageId`),
    PRIMARY KEY (`pinId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StarredMessage` (
    `starId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NOT NULL,
    `createdAt` VARCHAR(191) NOT NULL,

    INDEX `StarredMessage_messageId_idx`(`messageId`),
    UNIQUE INDEX `StarredMessage_customerId_messageId_key`(`customerId`, `messageId`),
    PRIMARY KEY (`starId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ScheduledMessage` (
    `scheduleId` VARCHAR(255) NOT NULL,
    `messageGroupId` VARCHAR(255) NOT NULL,
    `senderId` VARCHAR(255) NOT NULL,
    `type` ENUM('TEXT', 'IMAGE', 'IMAGE_BATCH', 'VIDEO', 'AUDIO', 'DOCUMENT', 'CONTACT', 'LOCATION', 'POLL', 'SYSTEM') NOT NULL,
    `payloadJson` TEXT NOT NULL,
    `scheduledFor` VARCHAR(191) NOT NULL,
    `status` ENUM('PENDING', 'SENT', 'CANCELLED') NOT NULL DEFAULT 'PENDING',

    INDEX `ScheduledMessage_status_scheduledFor_idx`(`status`, `scheduledFor`),
    INDEX `ScheduledMessage_messageGroupId_idx`(`messageGroupId`),
    PRIMARY KEY (`scheduleId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Story` (
    `storyId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `mediaType` ENUM('PHOTO', 'VIDEO', 'TEXT') NOT NULL,
    `mediaUrl` TEXT NULL,
    `textContent` TEXT NULL,
    `fontStyle` VARCHAR(64) NULL,
    `gradientPreset` VARCHAR(64) NULL,
    `durationSec` INTEGER NULL,
    `topicTag` VARCHAR(64) NULL,
    `audience` ENUM('PUBLIC', 'CONNECTIONS', 'CLOSE_FRIENDS', 'SELECTED', 'EXCEPT') NOT NULL DEFAULT 'CONNECTIONS',
    `isPublicReel` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` VARCHAR(191) NOT NULL,
    `expiresAt` VARCHAR(191) NOT NULL,

    INDEX `Story_customerId_expiresAt_idx`(`customerId`, `expiresAt`),
    INDEX `Story_isPublicReel_topicTag_expiresAt_idx`(`isPublicReel`, `topicTag`, `expiresAt`),
    PRIMARY KEY (`storyId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StoryViewer` (
    `viewId` VARCHAR(255) NOT NULL,
    `storyId` VARCHAR(255) NOT NULL,
    `viewerId` VARCHAR(255) NOT NULL,
    `reactionKey` VARCHAR(64) NULL,
    `isLiked` BOOLEAN NOT NULL DEFAULT false,
    `viewedAt` VARCHAR(191) NOT NULL,

    INDEX `StoryViewer_viewerId_idx`(`viewerId`),
    UNIQUE INDEX `StoryViewer_storyId_viewerId_key`(`storyId`, `viewerId`),
    PRIMARY KEY (`viewId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StoryReply` (
    `replyId` VARCHAR(255) NOT NULL,
    `storyId` VARCHAR(255) NOT NULL,
    `senderId` VARCHAR(255) NOT NULL,
    `messageId` VARCHAR(255) NULL,
    `content` TEXT NOT NULL,
    `createdAt` VARCHAR(191) NOT NULL,

    INDEX `StoryReply_storyId_createdAt_idx`(`storyId`, `createdAt`),
    PRIMARY KEY (`replyId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `StoryAudienceOverride` (
    `overrideId` VARCHAR(255) NOT NULL,
    `storyId` VARCHAR(255) NOT NULL,
    `targetId` VARCHAR(255) NOT NULL,
    `ruleType` ENUM('INCLUDE', 'EXCLUDE') NOT NULL,

    UNIQUE INDEX `StoryAudienceOverride_storyId_targetId_key`(`storyId`, `targetId`),
    PRIMARY KEY (`overrideId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CallHistory` (
    `callId` VARCHAR(255) NOT NULL,
    `callerId` VARCHAR(255) NOT NULL,
    `groupId` VARCHAR(255) NULL,
    `callType` ENUM('DIRECT', 'GROUP') NOT NULL,
    `callMode` ENUM('AUDIO', 'VIDEO') NOT NULL,
    `switchedToVideo` BOOLEAN NOT NULL DEFAULT false,
    `isE2ee` BOOLEAN NOT NULL DEFAULT true,
    `recordingUrl` TEXT NULL,
    `createdAt` VARCHAR(191) NOT NULL,
    `closedAt` VARCHAR(191) NULL,

    INDEX `CallHistory_callerId_createdAt_idx`(`callerId`, `createdAt`),
    INDEX `CallHistory_groupId_idx`(`groupId`),
    PRIMARY KEY (`callId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CallParticipant` (
    `callId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `pickupTime` VARCHAR(191) NULL,
    `hangTime` VARCHAR(191) NULL,
    `ringDuration` INTEGER NULL,
    `duration` INTEGER NULL,
    `callState` ENUM('ANSWERED', 'MISSED', 'DECLINED', 'CANCELLED') NOT NULL,
    `handRaised` BOOLEAN NOT NULL DEFAULT false,
    `screenSharing` BOOLEAN NOT NULL DEFAULT false,

    INDEX `CallParticipant_customerId_callState_idx`(`customerId`, `callState`),
    PRIMARY KEY (`callId`, `customerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CallDiagnostic` (
    `callId` VARCHAR(255) NOT NULL,
    `codec` VARCHAR(64) NULL,
    `avgBitrateKbps` INTEGER NULL,
    `packetLossPct` DOUBLE NULL,
    `jitterMs` INTEGER NULL,
    `networkType` VARCHAR(64) NULL,
    `audioPreset` VARCHAR(64) NULL,

    PRIMARY KEY (`callId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserChatPreference` (
    `prefId` VARCHAR(255) NOT NULL,
    `customerId` VARCHAR(255) NOT NULL,
    `messageGroupId` VARCHAR(255) NOT NULL,
    `isPinned` BOOLEAN NOT NULL DEFAULT false,
    `isLocked` BOOLEAN NOT NULL DEFAULT false,
    `isMuted` BOOLEAN NOT NULL DEFAULT false,
    `mutedUntil` VARCHAR(191) NULL,
    `maskNotifications` BOOLEAN NOT NULL DEFAULT false,
    `wallpaperId` VARCHAR(128) NULL,
    `wallpaperOpacity` DOUBLE NULL,
    `draftText` TEXT NULL,
    `updatedAt` VARCHAR(191) NOT NULL,

    INDEX `UserChatPreference_messageGroupId_idx`(`messageGroupId`),
    UNIQUE INDEX `UserChatPreference_customerId_messageGroupId_key`(`customerId`, `messageGroupId`),
    PRIMARY KEY (`prefId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserPreference` (
    `customerId` VARCHAR(255) NOT NULL,
    `themeMode` ENUM('SYSTEM', 'LIGHT', 'DARK') NOT NULL DEFAULT 'SYSTEM',
    `paletteId` VARCHAR(128) NULL,
    `customPaletteJson` JSON NULL,
    `wallpaperId` VARCHAR(128) NULL,
    `wallpaperOpacity` DOUBLE NULL,
    `callBackdropStyle` VARCHAR(128) NULL,
    `callVisualizerStyle` VARCHAR(128) NULL,
    `callHeroAvatarMode` BOOLEAN NOT NULL DEFAULT false,
    `callGlassDock` BOOLEAN NOT NULL DEFAULT true,
    `audioDspPreset` ENUM('ADAPTIVE', 'VOICE_CLARITY', 'STUDIO_HD', 'LOW_DATA') NOT NULL DEFAULT 'ADAPTIVE',
    `aiNoiseSuppression` ENUM('OFF', 'STANDARD', 'STRONG_AI') NOT NULL DEFAULT 'STANDARD',
    `aecEnabled` BOOLEAN NOT NULL DEFAULT true,
    `agcEnabled` BOOLEAN NOT NULL DEFAULT true,
    `voiceIsolationEnabled` BOOLEAN NOT NULL DEFAULT false,
    `micGainDb` DOUBLE NOT NULL DEFAULT 0,
    `useLessDataCellular` BOOLEAN NOT NULL DEFAULT false,
    `enterIsSend` BOOLEAN NOT NULL DEFAULT false,
    `mediaVisibility` BOOLEAN NOT NULL DEFAULT true,
    `fontSize` ENUM('SMALL', 'MEDIUM', 'LARGE') NOT NULL DEFAULT 'MEDIUM',
    `conversationTones` BOOLEAN NOT NULL DEFAULT true,
    `highPriorityPreviews` BOOLEAN NOT NULL DEFAULT true,
    `ringtoneId` VARCHAR(128) NULL,
    `wifiAutoDownloadJson` JSON NULL,
    `mobileAutoDownloadJson` JSON NULL,
    `appLanguage` VARCHAR(16) NOT NULL DEFAULT 'en',

    PRIMARY KEY (`customerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `user_qrToken_key` ON `user`(`qrToken`);

-- CreateIndex
CREATE INDEX `user_latitude_longitude_idx` ON `user`(`latitude`, `longitude`);

-- AddForeignKey
ALTER TABLE `UserSession` ADD CONSTRAINT `UserSession_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Passkey` ADD CONSTRAINT `Passkey_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserIdentityKey` ADD CONSTRAINT `UserIdentityKey_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrivacySetting` ADD CONSTRAINT `PrivacySetting_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrivacyAudienceOverride` ADD CONSTRAINT `PrivacyAudienceOverride_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrivacyAudienceOverride` ADD CONSTRAINT `PrivacyAudienceOverride_targetId_fkey` FOREIGN KEY (`targetId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BlockedUser` ADD CONSTRAINT `BlockedUser_blockerId_fkey` FOREIGN KEY (`blockerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BlockedUser` ADD CONSTRAINT `BlockedUser_blockedId_fkey` FOREIGN KEY (`blockedId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_reporterId_fkey` FOREIGN KEY (`reporterId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_reportedUserId_fkey` FOREIGN KEY (`reportedUserId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Report` ADD CONSTRAINT `Report_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Connection` ADD CONSTRAINT `Connection_connectorId_fkey` FOREIGN KEY (`connectorId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Connection` ADD CONSTRAINT `Connection_targetId_fkey` FOREIGN KEY (`targetId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Group` ADD CONSTRAINT `Group_creatorId_fkey` FOREIGN KEY (`creatorId`) REFERENCES `user`(`customerId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupParticipant` ADD CONSTRAINT `GroupParticipant_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`groupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupParticipant` ADD CONSTRAINT `GroupParticipant_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupInviteLink` ADD CONSTRAINT `GroupInviteLink_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`groupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupInviteLink` ADD CONSTRAINT `GroupInviteLink_createdBy_fkey` FOREIGN KEY (`createdBy`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupJoinRequest` ADD CONSTRAINT `GroupJoinRequest_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`groupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupJoinRequest` ADD CONSTRAINT `GroupJoinRequest_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GroupJoinRequest` ADD CONSTRAINT `GroupJoinRequest_invitedBy_fkey` FOREIGN KEY (`invitedBy`) REFERENCES `user`(`customerId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageGroup` ADD CONSTRAINT `MessageGroup_userOneId_fkey` FOREIGN KEY (`userOneId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageGroup` ADD CONSTRAINT `MessageGroup_userTwoId_fkey` FOREIGN KEY (`userTwoId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageGroup` ADD CONSTRAINT `MessageGroup_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`groupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageMetadata` ADD CONSTRAINT `MessageMetadata_messageGroupId_fkey` FOREIGN KEY (`messageGroupId`) REFERENCES `MessageGroup`(`messageGroupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageMetadata` ADD CONSTRAINT `MessageMetadata_replyToId_fkey` FOREIGN KEY (`replyToId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageMetadata` ADD CONSTRAINT `MessageMetadata_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageMetadata` ADD CONSTRAINT `MessageMetadata_receiverId_fkey` FOREIGN KEY (`receiverId`) REFERENCES `user`(`customerId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TextMessage` ADD CONSTRAINT `TextMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ImageMessage` ADD CONSTRAINT `ImageMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ImageBatchMetadata` ADD CONSTRAINT `ImageBatchMetadata_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BatchImage` ADD CONSTRAINT `BatchImage_batchId_fkey` FOREIGN KEY (`batchId`) REFERENCES `ImageBatchMetadata`(`batchId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `VideoMessage` ADD CONSTRAINT `VideoMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `AudioMessage` ADD CONSTRAINT `AudioMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DocumentMessage` ADD CONSTRAINT `DocumentMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactMessage` ADD CONSTRAINT `ContactMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ContactMessage` ADD CONSTRAINT `ContactMessage_sharedCustomerId_fkey` FOREIGN KEY (`sharedCustomerId`) REFERENCES `user`(`customerId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LocationMessage` ADD CONSTRAINT `LocationMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Poll` ADD CONSTRAINT `Poll_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PollOption` ADD CONSTRAINT `PollOption_pollId_fkey` FOREIGN KEY (`pollId`) REFERENCES `Poll`(`pollId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PollVote` ADD CONSTRAINT `PollVote_pollId_fkey` FOREIGN KEY (`pollId`) REFERENCES `Poll`(`pollId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PollVote` ADD CONSTRAINT `PollVote_optionId_fkey` FOREIGN KEY (`optionId`) REFERENCES `PollOption`(`optionId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PollVote` ADD CONSTRAINT `PollVote_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageReaction` ADD CONSTRAINT `MessageReaction_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageReaction` ADD CONSTRAINT `MessageReaction_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageReceipt` ADD CONSTRAINT `MessageReceipt_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageReceipt` ADD CONSTRAINT `MessageReceipt_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageRevision` ADD CONSTRAINT `MessageRevision_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PinnedMessage` ADD CONSTRAINT `PinnedMessage_messageGroupId_fkey` FOREIGN KEY (`messageGroupId`) REFERENCES `MessageGroup`(`messageGroupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PinnedMessage` ADD CONSTRAINT `PinnedMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PinnedMessage` ADD CONSTRAINT `PinnedMessage_pinnedBy_fkey` FOREIGN KEY (`pinnedBy`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StarredMessage` ADD CONSTRAINT `StarredMessage_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StarredMessage` ADD CONSTRAINT `StarredMessage_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScheduledMessage` ADD CONSTRAINT `ScheduledMessage_messageGroupId_fkey` FOREIGN KEY (`messageGroupId`) REFERENCES `MessageGroup`(`messageGroupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScheduledMessage` ADD CONSTRAINT `ScheduledMessage_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Story` ADD CONSTRAINT `Story_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryViewer` ADD CONSTRAINT `StoryViewer_storyId_fkey` FOREIGN KEY (`storyId`) REFERENCES `Story`(`storyId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryViewer` ADD CONSTRAINT `StoryViewer_viewerId_fkey` FOREIGN KEY (`viewerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryReply` ADD CONSTRAINT `StoryReply_storyId_fkey` FOREIGN KEY (`storyId`) REFERENCES `Story`(`storyId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryReply` ADD CONSTRAINT `StoryReply_senderId_fkey` FOREIGN KEY (`senderId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryReply` ADD CONSTRAINT `StoryReply_messageId_fkey` FOREIGN KEY (`messageId`) REFERENCES `MessageMetadata`(`messageId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryAudienceOverride` ADD CONSTRAINT `StoryAudienceOverride_storyId_fkey` FOREIGN KEY (`storyId`) REFERENCES `Story`(`storyId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `StoryAudienceOverride` ADD CONSTRAINT `StoryAudienceOverride_targetId_fkey` FOREIGN KEY (`targetId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CallHistory` ADD CONSTRAINT `CallHistory_callerId_fkey` FOREIGN KEY (`callerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CallHistory` ADD CONSTRAINT `CallHistory_groupId_fkey` FOREIGN KEY (`groupId`) REFERENCES `Group`(`groupId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CallParticipant` ADD CONSTRAINT `CallParticipant_callId_fkey` FOREIGN KEY (`callId`) REFERENCES `CallHistory`(`callId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CallParticipant` ADD CONSTRAINT `CallParticipant_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CallDiagnostic` ADD CONSTRAINT `CallDiagnostic_callId_fkey` FOREIGN KEY (`callId`) REFERENCES `CallHistory`(`callId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserChatPreference` ADD CONSTRAINT `UserChatPreference_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserChatPreference` ADD CONSTRAINT `UserChatPreference_messageGroupId_fkey` FOREIGN KEY (`messageGroupId`) REFERENCES `MessageGroup`(`messageGroupId`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserPreference` ADD CONSTRAINT `UserPreference_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `user`(`customerId`) ON DELETE CASCADE ON UPDATE CASCADE;
