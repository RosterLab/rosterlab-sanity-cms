import GeneralMedicinePage from "./GeneralMedicinePage";
import { getMedicineMetadata } from "./medicine-metadata";

export const metadata = getMedicineMetadata();

export default function Page() {
  return <GeneralMedicinePage />;
}
