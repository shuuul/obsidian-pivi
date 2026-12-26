/** Pinned Skills CLI package identity and staged-publish size limits. */

export const PINNED_SKILLS_CLI_PACKAGE = 'skills';
/**
 * Exact Skills CLI version bundled/resolved by Pivi. Lockfile v1->v2 migration
 * in 1.8+ clears hashes for locally edited or disabled skills; skillsCliMirror
 * skips re-importing unchanged upstream trees during that migration.
 */
export const PINNED_SKILLS_CLI_VERSION = '1.12.2';

export const SKILLS_STAGE_MAX_FILES = 200;
export const SKILLS_STAGE_MAX_FILE_BYTES = 512 * 1024;
export const SKILLS_STAGE_MAX_TOTAL_BYTES = 2 * 1024 * 1024;
export const SKILLS_STAGE_MAX_SKILL_MD_BYTES = 64 * 1024;
