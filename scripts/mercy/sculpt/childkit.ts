export * from "./sdf";
import { hand, type HandPose } from "./people";
/** the hand's shape alone, child-sized */
export const hand0 = (p: HandPose, skin: string) => hand({ stub: -0.12, ...p }, { skin, nail: skin, slim: 1, child: true }).f;
