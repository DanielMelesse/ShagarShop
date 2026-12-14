import { connection } from "next/server";
import { DealsListing } from "@/components/deals/DealsListing";
import { BuyerOnboardingTour } from "@/components/onboarding/BuyerOnboardingTour";
import { shuffleDeals } from "@/lib/deals";
import { getDealsProducts } from "@/lib/products-server";

export default async function HomePage() {
  // Render per request so the deal order is reshuffled for each visit and the
  // build never needs a database. The product query itself is cached for 60s
  // in products-server, so this stays cheap.
  await connection();
  const deals = shuffleDeals(await getDealsProducts());

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <BuyerOnboardingTour />
      <DealsListing deals={deals} />
    </div>
  );
}
