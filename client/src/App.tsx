import Home from "./pages/Home";
import Sources from "./pages/Sources";

export default function App() {
  return /^\/sources(?:\/index\.html|\/)?$/.test(window.location.pathname) ? <Sources /> : <Home />;
}
