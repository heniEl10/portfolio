import { HomePage } from "@/views/HomePage";
import { Ride } from "@/ride/Ride";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/");

export default function Page() {
  return (
    <>
      <Ride lang="en" />
      <div id="classic" className="scroll-mt-16">
        <HomePage lang="en" />
      </div>
    </>
  );
}
