import kidAutumnKnitBoy from '../assets/images/kid_autumn_knit_boy_1796982125483.jpg';
import kidBoyCasual from '../assets/images/kid_boy_casual_1796978799372.jpg';
import kidGirlCasual from '../assets/images/kid_girl_casual_1796978803422.jpg';
import kidModelBlackTee from '../assets/images/kid_model_black_tee_1796978799404.jpg';
import kidModelCreamHoodie from '../assets/images/kid_model_cream_hoodie_1796978796826.jpg';
import kidModelRedPlaid from '../assets/images/kid_model_red_plaid_1796978799132.jpg';
import kidPartyGirlEditorial from '../assets/images/kid_party_girl_editorial_1796982145051.jpg';
import kidYellowEditorial from '../assets/images/kid_yellow_editorial_1796978800934.jpg';

export const IMAGES = {
  autumnKnitBoy: kidAutumnKnitBoy,
  boyCasual: kidBoyCasual,
  girlCasual: kidGirlCasual,
  modelBlackTee: kidModelBlackTee,
  modelCreamHoodie: kidModelCreamHoodie,
  modelRedPlaid: kidModelRedPlaid,
  partyGirlEditorial: kidPartyGirlEditorial,
  yellowEditorial: kidYellowEditorial,
};

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/kid_autumn_knit_boy_1796982125483.jpg': kidAutumnKnitBoy,
  '/src/assets/images/kid_boy_casual_1796978799372.jpg': kidBoyCasual,
  '/src/assets/images/kid_girl_casual_1796978803422.jpg': kidGirlCasual,
  '/src/assets/images/kid_model_black_tee_1796978799404.jpg': kidModelBlackTee,
  '/src/assets/images/kid_model_cream_hoodie_1796978796826.jpg': kidModelCreamHoodie,
  '/src/assets/images/kid_model_red_plaid_1796978799132.jpg': kidModelRedPlaid,
  '/src/assets/images/kid_party_girl_editorial_1796982145051.jpg': kidPartyGirlEditorial,
  '/src/assets/images/kid_yellow_editorial_1796978800934.jpg': kidYellowEditorial,
};

export function resolveImageSrc(src: string): string {
  if (!src) return kidModelCreamHoodie;
  if (LEGACY_IMAGE_MAP[src]) return LEGACY_IMAGE_MAP[src];
  return src;
}
