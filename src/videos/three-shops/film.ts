import * as THREE from "three";
import type { World } from "./three/engine";
import { createLookDev } from "./lookdev";
export const createDev = async (r: THREE.WebGLRenderer, _f: number): Promise<World> => createLookDev(r);
