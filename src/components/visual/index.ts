/**
 * Barrel for reusable visual composition primitives (slots, logos, flows, motion).
 *
 * Connects to:
 * - DesignSystemPage specimens and any page that composes diagrams without POW-specific logic
 */
export { default as VisualSlot } from "./VisualSlot";
export type { VisualSlotProps } from "./VisualSlot";
export { default as LogoMark } from "./LogoMark";
export type { LogoMarkProps } from "./LogoMark";
export { default as LogoRow } from "./LogoRow";
export type { LogoRowProps } from "./LogoRow";
export { default as FlowArrow } from "./FlowArrow";
export type { FlowArrowProps } from "./FlowArrow";
export { default as FlowBoard } from "./FlowBoard";
export type { FlowBoardProps, FlowBoardStep } from "./FlowBoard";
export { default as MotionReveal } from "./MotionReveal";
export type { MotionRevealProps } from "./MotionReveal";
