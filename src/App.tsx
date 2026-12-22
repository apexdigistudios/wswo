import { useState } from "react";
import { SplashScreen } from "./screens/SplashScreen";
import { AuthScreen } from "./screens/AuthScreen";
import { AppShell } from "./screens/AppShell";
import type { Access } from "./content/home";

type Screen = "splash" | "auth" | "app";

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [access, setAccess] = useState<Access>("guest");

  return (
    <div key={screen} className="anim-screen-in min-h-[100dvh] w-full bg-canvas">
      {screen === "splash" && <SplashScreen onFinish={() => setScreen("auth")} />}

      {screen === "auth" && (
        <AuthScreen
          onContinue={(via) => {
            setAccess(via);
            setScreen("app");
          }}
        />
      )}

      {screen === "app" && <AppShell access={access} />}
    </div>
  );
}
