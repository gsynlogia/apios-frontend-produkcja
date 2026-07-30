import { errorConfigs } from "@/components/ui/error-configs";
import { ErrorPage } from "@/components/ui/error-page";

export default function NotFound() {
  return (
    <ErrorPage
      {...errorConfigs[404]}
      showHomeButton
      showBackButton
    />
  );
}
