import { Config } from "@remotion/cli/config";

// 3D layers (@remotion/three) need a GPU-capable GL backend in headless renders.
Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
Config.setConcurrency(1);
