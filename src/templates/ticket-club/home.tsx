import type { TemplateModule } from "@/extension";
import { buildClub } from "./data";
import { TicketClub } from "./club";

const Home: TemplateModule["Home"] = ({ context }) => (
  <main id="main">
    <TicketClub data={buildClub(context)} />
  </main>
);
export default Home;
