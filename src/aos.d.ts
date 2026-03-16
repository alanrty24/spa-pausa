declare module "aos" {
  export function init(options?: {
    once?: boolean;
    offset?: number;
    duration?: number;
    easing?: string;
    delay?: number;
    anchor?: string;
    anchorPlacement?: string;
  }): void;
  export function refresh(): void;
  export function refreshHard(): void;
}
