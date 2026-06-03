"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { OnboardingWizard } from "@/modules/onboarding/onboarding-wizard";

export default function OnboardingNewPage() {
  return (
    <ProtectedRoute permission="onboarding.manage">
      <OnboardingWizard />
    </ProtectedRoute>
  );
}
