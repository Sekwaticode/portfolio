import { Home } from "@/components/home";
import { getContributions } from "@/lib/github";

const GITHUB_USERNAME = "Sekwaticode";

export default async function Page() {
  const contributions = await getContributions(GITHUB_USERNAME);
  return <Home githubUsername={GITHUB_USERNAME} contributions={contributions} />;
}
