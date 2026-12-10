/**
 * Single source of truth for design values. UI code imports from here only; no colour, size,
 * radius, border, shadow, type or motion literal belongs outside src/theme (see STATUS.md →
 * Stage 1 exceptions).
 */
export * from './colors';
export * from './spacing';
export * from './typography';
export * from './motion';
