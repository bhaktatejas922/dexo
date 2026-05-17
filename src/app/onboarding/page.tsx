import { OnboardingProvider } from "./_components/onboarding-context";
import { OnboardingFlow } from "./_components/onboarding-flow";

export default function OnboardingPage() {
  return (
    <OnboardingProvider>
      <OnboardingFlow />
    </OnboardingProvider>
  );
}
