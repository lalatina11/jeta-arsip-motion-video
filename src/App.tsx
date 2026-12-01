import { registerRoot } from "remotion";
import { RemotionRoot } from "@/components/remotion/Root";
import "@/assets/css/shadcn.css";
import "@/components/remotion/theme.css";

// Remotion entry point: `bun run render` loads this file.
registerRoot(RemotionRoot);

const App = () => {
  return <div>App</div>;
};

export default App;
