import "./index.css";
import { Composition } from "remotion";
import { Video1 } from "./compositions/Video1";
import { V1, FPS } from "./lib/timing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Video1-CreateFunction"
        component={Video1}
        durationInFrames={V1.end}
        fps={FPS}
        width={1280}
        height={720}
      />
    </>
  );
};
