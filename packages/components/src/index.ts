export * from "./types";

export {
  auroraGradient,
  AuroraGradientPreview,
  AuroraGradient,
} from "./elements/gradients/aurora-gradient";
export {
  radialSpotlight,
  RadialSpotlightPreview,
  RadialSpotlight,
} from "./elements/gradients/radial-spotlight";
export {
  sunsetGlow,
  SunsetGlowPreview,
  SunsetGlow,
} from "./elements/gradients/sunset-glow";
export {
  prismaConic,
  PrismaConicPreview,
  PrismaConic,
} from "./elements/gradients/prisma-conic";
export {
  oceanicMesh,
  OceanicMeshPreview,
  OceanicMesh,
} from "./elements/gradients/oceanic-mesh";
export { softGrid, SoftGridPreview, SoftGrid } from "./elements/backgrounds/soft-grid";
export { dotMatrix, DotMatrixPreview, DotMatrix } from "./elements/backgrounds/dot-matrix";
export {
  spotlightGrid,
  SpotlightGridPreview,
  SpotlightGrid,
} from "./elements/backgrounds/spotlight-grid";
export { crossGrid, CrossGridPreview, CrossGrid } from "./elements/backgrounds/cross-grid";
export {
  diagonalStripes,
  DiagonalStripesPreview,
  DiagonalStripes,
} from "./elements/backgrounds/diagonal-stripes";
export { radialDots, RadialDotsPreview, RadialDots } from "./elements/backgrounds/radial-dots";
export { meshAurora, MeshAuroraPreview, MeshAurora } from "./elements/backgrounds/mesh-aurora";
export { horizonGlow, HorizonGlowPreview, HorizonGlow } from "./elements/backgrounds/horizon-glow";
export {
  isometricGrid,
  IsometricGridPreview,
  IsometricGrid,
} from "./elements/backgrounds/isometric-grid";
export {
  concentricRings,
  ConcentricRingsPreview,
  ConcentricRings,
} from "./elements/backgrounds/concentric-rings";
export { checkerWeave, CheckerWeavePreview, CheckerWeave } from "./elements/backgrounds/checker-weave";
export { featureCard, FeatureCardPreview, FeatureCard } from "./elements/cards/feature-card";
export { pricingCard, PricingCardPreview, PricingCard } from "./elements/cards/pricing-card";
export { profileCard, ProfileCardPreview, ProfileCard } from "./elements/cards/profile-card";
export { statCard, StatCardPreview, StatCard } from "./elements/cards/stat-card";
export { glassPanel, GlassPanelPreview, GlassPanel } from "./elements/effects/glass-panel";
export { pulseBeacon, PulseBeaconPreview, PulseBeacon } from "./elements/effects/pulse-beacon";
export {
  gradientBorder,
  GradientBorderPreview,
  GradientBorder,
} from "./elements/effects/gradient-border";
export { textShimmer, TextShimmerPreview, TextShimmer } from "./elements/effects/text-shimmer";
export { simpleButton, SimpleButtonPreview } from "./elements/buttons/simple-button";
export {
  popoverButton,
  PopoverButtonPreview,
  PopoverButton,
  popupButton,
  PopupButtonPreview,
  PopupButton,
} from "./elements/buttons/popup-button";
export {
  shimmerButton,
  ShimmerButtonPreview,
  ShimmerButton,
} from "./elements/buttons/shimmer-button";
export {
  glowButton,
  GlowButtonPreview,
  GlowButton,
} from "./elements/buttons/glow-button";
export {
  hoverButton,
  HoverButtonPreview,
  HoverButton,
} from "./elements/buttons/hover-button";
export {
  outlineButton,
  OutlineButtonPreview,
  OutlineButton,
} from "./elements/buttons/outline-button";
export {
  tactileButton,
  TactileButtonPreview,
  TactileButton,
} from "./elements/buttons/tactile-button";
export {
  glassButton,
  GlassButtonPreview,
  GlassButton,
} from "./elements/buttons/glass-button";
export {
  splitButton,
  SplitButtonPreview,
  SplitButton,
} from "./elements/buttons/split-button";

import { auroraGradient } from "./elements/gradients/aurora-gradient";
import { radialSpotlight } from "./elements/gradients/radial-spotlight";
import { sunsetGlow } from "./elements/gradients/sunset-glow";
import { prismaConic } from "./elements/gradients/prisma-conic";
import { oceanicMesh } from "./elements/gradients/oceanic-mesh";
import { softGrid } from "./elements/backgrounds/soft-grid";
import { dotMatrix } from "./elements/backgrounds/dot-matrix";
import { spotlightGrid } from "./elements/backgrounds/spotlight-grid";
import { crossGrid } from "./elements/backgrounds/cross-grid";
import { diagonalStripes } from "./elements/backgrounds/diagonal-stripes";
import { radialDots } from "./elements/backgrounds/radial-dots";
import { meshAurora } from "./elements/backgrounds/mesh-aurora";
import { horizonGlow } from "./elements/backgrounds/horizon-glow";
import { isometricGrid } from "./elements/backgrounds/isometric-grid";
import { concentricRings } from "./elements/backgrounds/concentric-rings";
import { checkerWeave } from "./elements/backgrounds/checker-weave";
import { featureCard } from "./elements/cards/feature-card";
import { pricingCard } from "./elements/cards/pricing-card";
import { profileCard } from "./elements/cards/profile-card";
import { statCard } from "./elements/cards/stat-card";
import { glassPanel } from "./elements/effects/glass-panel";
import { pulseBeacon } from "./elements/effects/pulse-beacon";
import { gradientBorder } from "./elements/effects/gradient-border";
import { textShimmer } from "./elements/effects/text-shimmer";
import { simpleButton } from "./elements/buttons/simple-button";
import { popoverButton } from "./elements/buttons/popup-button";
import { shimmerButton } from "./elements/buttons/shimmer-button";
import { glowButton } from "./elements/buttons/glow-button";
import { hoverButton } from "./elements/buttons/hover-button";
import { outlineButton } from "./elements/buttons/outline-button";
import { tactileButton } from "./elements/buttons/tactile-button";
import { glassButton } from "./elements/buttons/glass-button";
import { splitButton } from "./elements/buttons/split-button";
import type { ComponentItem } from "./types";

export const componentsRegistry: ComponentItem[] = [
  simpleButton,
  popoverButton,
  shimmerButton,
  glowButton,
  hoverButton,
  outlineButton,
  tactileButton,
  glassButton,
  splitButton,
  softGrid,
  dotMatrix,
  spotlightGrid,
  crossGrid,
  diagonalStripes,
  radialDots,
  meshAurora,
  horizonGlow,
  isometricGrid,
  concentricRings,
  checkerWeave,
  featureCard,
  pricingCard,
  profileCard,
  statCard,
  glassPanel,
  pulseBeacon,
  gradientBorder,
  textShimmer,
  auroraGradient,
  radialSpotlight,
  sunsetGlow,
  prismaConic,
  oceanicMesh,
];
