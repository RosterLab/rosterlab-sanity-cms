import GeneralMedicinePage from "@/app/industries/healthcare/general-medicine-rostering/GeneralMedicinePage";
import { getMedicineMetadata } from "@/app/industries/healthcare/general-medicine-rostering/medicine-metadata";

export const metadata = getMedicineMetadata(true);

export default function Page() {
  return <GeneralMedicinePage isUS />;
}
