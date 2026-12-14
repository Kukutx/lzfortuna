import type { TemplateModule } from "@/extension";
import { buildPond } from "./data";
import { PondHome } from "./pond-home";

const Home: TemplateModule["Home"] = ({ context }) => <PondHome data={buildPond(context)} />;
export default Home;
