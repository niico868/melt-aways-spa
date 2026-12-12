// One place for the picture shown with each treatment (cards + detail pages).
// Keys must match SERVICES slugs in src/lib/site.ts.
import fatMelting from "@/assets/treatments/Fat_Melting.png.media";
import skinTight from "@/assets/treatments/Skin_Tightening.png.media";
import antiAging from "@/assets/treatments/Anti_Aging.png.media";
import muscleToning from "@/assets/treatments/Muscle_Toning.png.media";
import breastFiller from "@/assets/treatments/Breast_Filler.png.media";
import buttFiller from "@/assets/treatments/Butt_Lift.png.media";
import cavitation from "@/assets/treatments/Cavitation.jpg.media";
import lymphatic from "@/assets/treatments/Lymphatic_Drainage.png.media";
import slimming from "@/assets/treatments/Fat_Dissolving.png.media";
import peptides from "@/assets/treatments/Peptides.png.media";
import bodyContour from "@/assets/treatments/Body_Contouring.png.media";
import ivTherapy from "@/assets/treatments/IV_Therapy.jpg";

export const SERVICE_IMAGES: Record<string, string> = {
  "fat-melting": fatMelting.url,
  "skin-tightening": skinTight.url,
  "anti-aging": antiAging.url,
  "muscle-toning": muscleToning.url,
  "breast-filler": breastFiller.url,
  "butt-filler": buttFiller.url,
  "cavitation": cavitation.url,
  "lymphatic-drainage": lymphatic.url,
  "slimming-injections": slimming.url,
  "peptides": peptides.url,
  "body-contouring": bodyContour.url,
  "iv-therapy": ivTherapy,
  // Placeholders until dedicated photos exist.
  "micro-needling": antiAging.url,
  "vampire-facial": antiAging.url,
  "morpheus8": skinTight.url,
};

/** Treatments that need a signed consent form before the first session. */
export const CONSENT_REQUIRED = new Set([
  "breast-filler", "butt-filler", "micro-needling", "vampire-facial", "morpheus8",
  "slimming-injections", "peptides", "iv-therapy",
]);
