import type { Caption } from "@remotion/captions";

export type KeptSegment = {
  readonly index: number;
  readonly trimBeforeFrames: number;
  readonly durationInFrames: number;
  readonly outputStartFrame: number;
  readonly outputEndFrame: number;
  readonly zoomScale: number;
  readonly zoomPush: number;
};

export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 2783;

export const KEPT_SEGMENTS: KeptSegment[] = [
  {
    index: 0,
    trimBeforeFrames: 46,
    durationInFrames: 28,
    outputStartFrame: 0,
    outputEndFrame: 28,
    zoomScale: 1.0,
    zoomPush: 0.03,
  },
  {
    index: 1,
    trimBeforeFrames: 123,
    durationInFrames: 190,
    outputStartFrame: 28,
    outputEndFrame: 218,
    zoomScale: 1.12,
    zoomPush: 0.0,
  },
  {
    index: 2,
    trimBeforeFrames: 334,
    durationInFrames: 230,
    outputStartFrame: 218,
    outputEndFrame: 448,
    zoomScale: 1.0,
    zoomPush: 0.03,
  },
  {
    index: 3,
    trimBeforeFrames: 579,
    durationInFrames: 760,
    outputStartFrame: 448,
    outputEndFrame: 1208,
    zoomScale: 1.14,
    zoomPush: 0.0,
  },
  {
    index: 4,
    trimBeforeFrames: 1359,
    durationInFrames: 30,
    outputStartFrame: 1208,
    outputEndFrame: 1238,
    zoomScale: 1.04,
    zoomPush: 0.03,
  },
  {
    index: 5,
    trimBeforeFrames: 1403,
    durationInFrames: 873,
    outputStartFrame: 1238,
    outputEndFrame: 2111,
    zoomScale: 1.11,
    zoomPush: 0.0,
  },
  {
    index: 6,
    trimBeforeFrames: 2285,
    durationInFrames: 38,
    outputStartFrame: 2111,
    outputEndFrame: 2149,
    zoomScale: 1.0,
    zoomPush: 0.03,
  },
  {
    index: 7,
    trimBeforeFrames: 2350,
    durationInFrames: 397,
    outputStartFrame: 2149,
    outputEndFrame: 2546,
    zoomScale: 1.13,
    zoomPush: 0.0,
  },
  {
    index: 8,
    trimBeforeFrames: 2785,
    durationInFrames: 24,
    outputStartFrame: 2546,
    outputEndFrame: 2570,
    zoomScale: 1.0,
    zoomPush: 0.03,
  },
  {
    index: 9,
    trimBeforeFrames: 2822,
    durationInFrames: 28,
    outputStartFrame: 2570,
    outputEndFrame: 2598,
    zoomScale: 1.1,
    zoomPush: 0.0,
  },
  {
    index: 10,
    trimBeforeFrames: 2871,
    durationInFrames: 124,
    outputStartFrame: 2598,
    outputEndFrame: 2722,
    zoomScale: 1.0,
    zoomPush: 0.03,
  },
  {
    index: 11,
    trimBeforeFrames: 3004,
    durationInFrames: 61,
    outputStartFrame: 2722,
    outputEndFrame: 2783,
    zoomScale: 1.08,
    zoomPush: 0.0,
  },
];

export const CAPTIONS: Caption[] = [
  {
    "text": "नमस्कार",
    "startMs": 47,
    "endMs": 707,
    "timestampMs": 377,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 1113,
    "endMs": 1773,
    "timestampMs": 1443,
    "confidence": 0.95
  },
  {
    "text": " लहान",
    "startMs": 1773,
    "endMs": 2093,
    "timestampMs": 1933,
    "confidence": 0.95
  },
  {
    "text": " होते",
    "startMs": 2093,
    "endMs": 2333,
    "timestampMs": 2213,
    "confidence": 0.95
  },
  {
    "text": " ना,",
    "startMs": 2333,
    "endMs": 2433,
    "timestampMs": 2383,
    "confidence": 0.95
  },
  {
    "text": " तेव्हा",
    "startMs": 2613,
    "endMs": 3133,
    "timestampMs": 2873,
    "confidence": 0.95
  },
  {
    "text": " आमच्या",
    "startMs": 3133,
    "endMs": 3433,
    "timestampMs": 3283,
    "confidence": 0.95
  },
  {
    "text": " घरी",
    "startMs": 3433,
    "endMs": 3793,
    "timestampMs": 3613,
    "confidence": 0.95
  },
  {
    "text": " टीव्ही",
    "startMs": 3793,
    "endMs": 4533,
    "timestampMs": 4163,
    "confidence": 0.95
  },
  {
    "text": " नव्हता",
    "startMs": 4533,
    "endMs": 4853,
    "timestampMs": 4693,
    "confidence": 0.95
  },
  {
    "text": " ना",
    "startMs": 4853,
    "endMs": 5093,
    "timestampMs": 4973,
    "confidence": 0.95
  },
  {
    "text": " पहिल्या",
    "startMs": 5093,
    "endMs": 6093,
    "timestampMs": 5593,
    "confidence": 0.95
  },
  {
    "text": " आमच्या",
    "startMs": 6093,
    "endMs": 6233,
    "timestampMs": 6163,
    "confidence": 0.95
  },
  {
    "text": " घरी",
    "startMs": 6233,
    "endMs": 6453,
    "timestampMs": 6343,
    "confidence": 0.95
  },
  {
    "text": " रेडिओ",
    "startMs": 6453,
    "endMs": 6773,
    "timestampMs": 6613,
    "confidence": 0.95
  },
  {
    "text": " होता",
    "startMs": 6773,
    "endMs": 7053,
    "timestampMs": 6913,
    "confidence": 0.95
  },
  {
    "text": " माझे",
    "startMs": 7283,
    "endMs": 7673,
    "timestampMs": 7478,
    "confidence": 0.95
  },
  {
    "text": " आजोबा",
    "startMs": 7673,
    "endMs": 8013,
    "timestampMs": 7843,
    "confidence": 0.95
  },
  {
    "text": " रोज",
    "startMs": 8013,
    "endMs": 8333,
    "timestampMs": 8173,
    "confidence": 0.95
  },
  {
    "text": " रेडिओवरती",
    "startMs": 8333,
    "endMs": 9093,
    "timestampMs": 8713,
    "confidence": 0.95
  },
  {
    "text": " कार्यक्रम",
    "startMs": 9093,
    "endMs": 10033,
    "timestampMs": 9563,
    "confidence": 0.95
  },
  {
    "text": " ऐकायचे",
    "startMs": 10033,
    "endMs": 10593,
    "timestampMs": 10313,
    "confidence": 0.95
  },
  {
    "text": " तेव्हा",
    "startMs": 10593,
    "endMs": 10933,
    "timestampMs": 10763,
    "confidence": 0.95
  },
  {
    "text": " बातम्या",
    "startMs": 10933,
    "endMs": 11313,
    "timestampMs": 11123,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 11313,
    "endMs": 11513,
    "timestampMs": 11413,
    "confidence": 0.95
  },
  {
    "text": " आकाशवाणी",
    "startMs": 11513,
    "endMs": 12193,
    "timestampMs": 11853,
    "confidence": 0.95
  },
  {
    "text": " केंद्र,",
    "startMs": 12193,
    "endMs": 12513,
    "timestampMs": 12353,
    "confidence": 0.95
  },
  {
    "text": " विविध",
    "startMs": 12653,
    "endMs": 12913,
    "timestampMs": 12783,
    "confidence": 0.95
  },
  {
    "text": " भारती",
    "startMs": 12913,
    "endMs": 13413,
    "timestampMs": 13163,
    "confidence": 0.95
  },
  {
    "text": " हे",
    "startMs": 13413,
    "endMs": 13973,
    "timestampMs": 13693,
    "confidence": 0.95
  },
  {
    "text": " सगळं",
    "startMs": 13973,
    "endMs": 14293,
    "timestampMs": 14133,
    "confidence": 0.95
  },
  {
    "text": " चालायचं",
    "startMs": 14293,
    "endMs": 14773,
    "timestampMs": 14533,
    "confidence": 0.95
  },
  {
    "text": " तेव्हा",
    "startMs": 14933,
    "endMs": 15373,
    "timestampMs": 15153,
    "confidence": 0.95
  },
  {
    "text": " आमच्या",
    "startMs": 15373,
    "endMs": 15533,
    "timestampMs": 15453,
    "confidence": 0.95
  },
  {
    "text": " घरी",
    "startMs": 15533,
    "endMs": 15773,
    "timestampMs": 15653,
    "confidence": 0.95
  },
  {
    "text": " रेडिओ",
    "startMs": 15773,
    "endMs": 16173,
    "timestampMs": 15973,
    "confidence": 0.95
  },
  {
    "text": " जास्त",
    "startMs": 16173,
    "endMs": 16653,
    "timestampMs": 16413,
    "confidence": 0.95
  },
  {
    "text": " ऐकला",
    "startMs": 16653,
    "endMs": 17093,
    "timestampMs": 16873,
    "confidence": 0.95
  },
  {
    "text": " गेला",
    "startMs": 17093,
    "endMs": 17353,
    "timestampMs": 17223,
    "confidence": 0.95
  },
  {
    "text": " तेव्हाच्या",
    "startMs": 17353,
    "endMs": 18573,
    "timestampMs": 17963,
    "confidence": 0.95
  },
  {
    "text": " ज्या",
    "startMs": 18573,
    "endMs": 18773,
    "timestampMs": 18673,
    "confidence": 0.95
  },
  {
    "text": " कार्यक्रमांमध्ये",
    "startMs": 18773,
    "endMs": 19733,
    "timestampMs": 19253,
    "confidence": 0.95
  },
  {
    "text": " अमीन",
    "startMs": 19733,
    "endMs": 20093,
    "timestampMs": 19913,
    "confidence": 0.95
  },
  {
    "text": " सयानी",
    "startMs": 20093,
    "endMs": 20473,
    "timestampMs": 20283,
    "confidence": 0.95
  },
  {
    "text": " सर",
    "startMs": 20473,
    "endMs": 20793,
    "timestampMs": 20633,
    "confidence": 0.95
  },
  {
    "text": " रेणू",
    "startMs": 20793,
    "endMs": 21673,
    "timestampMs": 21233,
    "confidence": 0.95
  },
  {
    "text": " बन्सल",
    "startMs": 21673,
    "endMs": 22033,
    "timestampMs": 21853,
    "confidence": 0.95
  },
  {
    "text": " मॅडम",
    "startMs": 22033,
    "endMs": 22413,
    "timestampMs": 22223,
    "confidence": 0.95
  },
  {
    "text": " राजेश्वरी",
    "startMs": 22413,
    "endMs": 23573,
    "timestampMs": 22993,
    "confidence": 0.95
  },
  {
    "text": " मॅडम",
    "startMs": 23573,
    "endMs": 24133,
    "timestampMs": 23853,
    "confidence": 0.95
  },
  {
    "text": " तेव्हा",
    "startMs": 24133,
    "endMs": 24413,
    "timestampMs": 24273,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 24413,
    "endMs": 24573,
    "timestampMs": 24493,
    "confidence": 0.95
  },
  {
    "text": " ते",
    "startMs": 24573,
    "endMs": 24673,
    "timestampMs": 24623,
    "confidence": 0.95
  },
  {
    "text": " कार्यक्रम",
    "startMs": 24673,
    "endMs": 25113,
    "timestampMs": 24893,
    "confidence": 0.95
  },
  {
    "text": " आपले",
    "startMs": 25113,
    "endMs": 25393,
    "timestampMs": 25253,
    "confidence": 0.95
  },
  {
    "text": " होते",
    "startMs": 25393,
    "endMs": 25893,
    "timestampMs": 25643,
    "confidence": 0.95
  },
  {
    "text": " छान",
    "startMs": 25893,
    "endMs": 26253,
    "timestampMs": 26073,
    "confidence": 0.95
  },
  {
    "text": " सखी",
    "startMs": 26253,
    "endMs": 26973,
    "timestampMs": 26613,
    "confidence": 0.95
  },
  {
    "text": " सहेली",
    "startMs": 26973,
    "endMs": 27453,
    "timestampMs": 27213,
    "confidence": 0.95
  },
  {
    "text": " वगैरे",
    "startMs": 27453,
    "endMs": 27833,
    "timestampMs": 27643,
    "confidence": 0.95
  },
  {
    "text": " ते",
    "startMs": 28493,
    "endMs": 28673,
    "timestampMs": 28583,
    "confidence": 0.95
  },
  {
    "text": " अशा",
    "startMs": 28673,
    "endMs": 28953,
    "timestampMs": 28813,
    "confidence": 0.95
  },
  {
    "text": " ना",
    "startMs": 28953,
    "endMs": 29093,
    "timestampMs": 29023,
    "confidence": 0.95
  },
  {
    "text": " इतके",
    "startMs": 29093,
    "endMs": 29353,
    "timestampMs": 29223,
    "confidence": 0.95
  },
  {
    "text": " सुंदर",
    "startMs": 29353,
    "endMs": 29913,
    "timestampMs": 29633,
    "confidence": 0.95
  },
  {
    "text": " अशा",
    "startMs": 29913,
    "endMs": 30113,
    "timestampMs": 30013,
    "confidence": 0.95
  },
  {
    "text": " गप्पा",
    "startMs": 30113,
    "endMs": 30473,
    "timestampMs": 30293,
    "confidence": 0.95
  },
  {
    "text": " मारायचे",
    "startMs": 30473,
    "endMs": 30973,
    "timestampMs": 30723,
    "confidence": 0.95
  },
  {
    "text": " की",
    "startMs": 30973,
    "endMs": 31893,
    "timestampMs": 31433,
    "confidence": 0.95
  },
  {
    "text": " आपण",
    "startMs": 31893,
    "endMs": 32933,
    "timestampMs": 32413,
    "confidence": 0.95
  },
  {
    "text": " जसे",
    "startMs": 32933,
    "endMs": 33173,
    "timestampMs": 33053,
    "confidence": 0.95
  },
  {
    "text": " मैत्रिणी",
    "startMs": 33173,
    "endMs": 33573,
    "timestampMs": 33373,
    "confidence": 0.95
  },
  {
    "text": " अशा",
    "startMs": 33573,
    "endMs": 33793,
    "timestampMs": 33683,
    "confidence": 0.95
  },
  {
    "text": " समोर",
    "startMs": 33793,
    "endMs": 34093,
    "timestampMs": 33943,
    "confidence": 0.95
  },
  {
    "text": " बसून",
    "startMs": 34093,
    "endMs": 34473,
    "timestampMs": 34283,
    "confidence": 0.95
  },
  {
    "text": " गप्पा",
    "startMs": 34473,
    "endMs": 35013,
    "timestampMs": 34743,
    "confidence": 0.95
  },
  {
    "text": " मारतो",
    "startMs": 35013,
    "endMs": 35413,
    "timestampMs": 35213,
    "confidence": 0.95
  },
  {
    "text": " तसे",
    "startMs": 35413,
    "endMs": 35933,
    "timestampMs": 35673,
    "confidence": 0.95
  },
  {
    "text": " ते",
    "startMs": 35933,
    "endMs": 36013,
    "timestampMs": 35973,
    "confidence": 0.95
  },
  {
    "text": " रेडिओवरती",
    "startMs": 36013,
    "endMs": 36653,
    "timestampMs": 36333,
    "confidence": 0.95
  },
  {
    "text": " गप्पा",
    "startMs": 36653,
    "endMs": 36993,
    "timestampMs": 36823,
    "confidence": 0.95
  },
  {
    "text": " मारायचे",
    "startMs": 36993,
    "endMs": 37513,
    "timestampMs": 37253,
    "confidence": 0.95
  },
  {
    "text": " ते",
    "startMs": 37513,
    "endMs": 38073,
    "timestampMs": 37793,
    "confidence": 0.95
  },
  {
    "text": " खूप",
    "startMs": 38073,
    "endMs": 38373,
    "timestampMs": 38223,
    "confidence": 0.95
  },
  {
    "text": " कनेक्ट",
    "startMs": 38373,
    "endMs": 38833,
    "timestampMs": 38603,
    "confidence": 0.95
  },
  {
    "text": " व्हायचं",
    "startMs": 38833,
    "endMs": 39253,
    "timestampMs": 39043,
    "confidence": 0.95
  },
  {
    "text": " अगदी",
    "startMs": 39253,
    "endMs": 40113,
    "timestampMs": 39683,
    "confidence": 0.95
  },
  {
    "text": " तर",
    "startMs": 40267,
    "endMs": 40687,
    "timestampMs": 40477,
    "confidence": 0.95
  },
  {
    "text": " मला",
    "startMs": 40687,
    "endMs": 41247,
    "timestampMs": 40967,
    "confidence": 0.95
  },
  {
    "text": " ना",
    "startMs": 41940,
    "endMs": 42200,
    "timestampMs": 42070,
    "confidence": 0.95
  },
  {
    "text": " माझे",
    "startMs": 42200,
    "endMs": 42420,
    "timestampMs": 42310,
    "confidence": 0.95
  },
  {
    "text": " Communication",
    "startMs": 42420,
    "endMs": 43040,
    "timestampMs": 42730,
    "confidence": 0.95
  },
  {
    "text": " Skills",
    "startMs": 43040,
    "endMs": 43480,
    "timestampMs": 43260,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 43480,
    "endMs": 44340,
    "timestampMs": 43910,
    "confidence": 0.95
  },
  {
    "text": " Voice",
    "startMs": 44340,
    "endMs": 45020,
    "timestampMs": 44680,
    "confidence": 0.95
  },
  {
    "text": " Modulation",
    "startMs": 45020,
    "endMs": 45900,
    "timestampMs": 45460,
    "confidence": 0.95
  },
  {
    "text": " म्हणतात",
    "startMs": 45900,
    "endMs": 46440,
    "timestampMs": 46170,
    "confidence": 0.95
  },
  {
    "text": " किंवा",
    "startMs": 46440,
    "endMs": 46700,
    "timestampMs": 46570,
    "confidence": 0.95
  },
  {
    "text": " आता",
    "startMs": 46700,
    "endMs": 46860,
    "timestampMs": 46780,
    "confidence": 0.95
  },
  {
    "text": " जे",
    "startMs": 46860,
    "endMs": 47000,
    "timestampMs": 46930,
    "confidence": 0.95
  },
  {
    "text": " Voice",
    "startMs": 47000,
    "endMs": 47320,
    "timestampMs": 47160,
    "confidence": 0.95
  },
  {
    "text": " Crafting",
    "startMs": 47320,
    "endMs": 47780,
    "timestampMs": 47550,
    "confidence": 0.95
  },
  {
    "text": " आमच्या",
    "startMs": 47780,
    "endMs": 48040,
    "timestampMs": 47910,
    "confidence": 0.95
  },
  {
    "text": " Mentors",
    "startMs": 48040,
    "endMs": 48400,
    "timestampMs": 48220,
    "confidence": 0.95
  },
  {
    "text": " ने",
    "startMs": 48400,
    "endMs": 48500,
    "timestampMs": 48450,
    "confidence": 0.95
  },
  {
    "text": " आम्हाला",
    "startMs": 48500,
    "endMs": 48760,
    "timestampMs": 48630,
    "confidence": 0.95
  },
  {
    "text": " जे",
    "startMs": 48760,
    "endMs": 48840,
    "timestampMs": 48800,
    "confidence": 0.95
  },
  {
    "text": " सांगितलं",
    "startMs": 48840,
    "endMs": 49460,
    "timestampMs": 49150,
    "confidence": 0.95
  },
  {
    "text": " त्या",
    "startMs": 49460,
    "endMs": 49780,
    "timestampMs": 49620,
    "confidence": 0.95
  },
  {
    "text": " हिशोबानी",
    "startMs": 49780,
    "endMs": 50000,
    "timestampMs": 49890,
    "confidence": 0.95
  },
  {
    "text": " ते",
    "startMs": 50000,
    "endMs": 50820,
    "timestampMs": 50410,
    "confidence": 0.95
  },
  {
    "text": " Voice",
    "startMs": 50820,
    "endMs": 51180,
    "timestampMs": 51000,
    "confidence": 0.95
  },
  {
    "text": " Crafting",
    "startMs": 51180,
    "endMs": 51680,
    "timestampMs": 51430,
    "confidence": 0.95
  },
  {
    "text": " जे",
    "startMs": 51680,
    "endMs": 51900,
    "timestampMs": 51790,
    "confidence": 0.95
  },
  {
    "text": " आहे",
    "startMs": 51900,
    "endMs": 52040,
    "timestampMs": 51970,
    "confidence": 0.95
  },
  {
    "text": " त्या",
    "startMs": 52040,
    "endMs": 52620,
    "timestampMs": 52330,
    "confidence": 0.95
  },
  {
    "text": " Skills",
    "startMs": 52620,
    "endMs": 52960,
    "timestampMs": 52790,
    "confidence": 0.95
  },
  {
    "text": " वरती",
    "startMs": 52960,
    "endMs": 53240,
    "timestampMs": 53100,
    "confidence": 0.95
  },
  {
    "text": " मला",
    "startMs": 53240,
    "endMs": 53480,
    "timestampMs": 53360,
    "confidence": 0.95
  },
  {
    "text": " काम",
    "startMs": 53480,
    "endMs": 53740,
    "timestampMs": 53610,
    "confidence": 0.95
  },
  {
    "text": " करायचंय",
    "startMs": 53740,
    "endMs": 54160,
    "timestampMs": 53950,
    "confidence": 0.95
  },
  {
    "text": " ही",
    "startMs": 54160,
    "endMs": 54500,
    "timestampMs": 54330,
    "confidence": 0.95
  },
  {
    "text": " एक",
    "startMs": 54500,
    "endMs": 54860,
    "timestampMs": 54680,
    "confidence": 0.95
  },
  {
    "text": " गोष्ट",
    "startMs": 54860,
    "endMs": 55160,
    "timestampMs": 55010,
    "confidence": 0.95
  },
  {
    "text": " मला",
    "startMs": 55160,
    "endMs": 55520,
    "timestampMs": 55340,
    "confidence": 0.95
  },
  {
    "text": " शिकावीशी",
    "startMs": 55520,
    "endMs": 56440,
    "timestampMs": 55980,
    "confidence": 0.95
  },
  {
    "text": " वाटते",
    "startMs": 56440,
    "endMs": 56860,
    "timestampMs": 56650,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 56860,
    "endMs": 57480,
    "timestampMs": 57170,
    "confidence": 0.95
  },
  {
    "text": " I",
    "startMs": 57480,
    "endMs": 57700,
    "timestampMs": 57590,
    "confidence": 0.95
  },
  {
    "text": " hope",
    "startMs": 57700,
    "endMs": 58020,
    "timestampMs": 57860,
    "confidence": 0.95
  },
  {
    "text": " की",
    "startMs": 58020,
    "endMs": 58500,
    "timestampMs": 58260,
    "confidence": 0.95
  },
  {
    "text": " Diadem",
    "startMs": 58500,
    "endMs": 59480,
    "timestampMs": 58990,
    "confidence": 0.95
  },
  {
    "text": " Mrs.",
    "startMs": 59480,
    "endMs": 59840,
    "timestampMs": 59660,
    "confidence": 0.95
  },
  {
    "text": " Maharashtra",
    "startMs": 59840,
    "endMs": 60380,
    "timestampMs": 60110,
    "confidence": 0.95
  },
  {
    "text": " हा",
    "startMs": 60380,
    "endMs": 60500,
    "timestampMs": 60440,
    "confidence": 0.95
  },
  {
    "text": " जो",
    "startMs": 60500,
    "endMs": 60580,
    "timestampMs": 60540,
    "confidence": 0.95
  },
  {
    "text": " platform",
    "startMs": 60580,
    "endMs": 61000,
    "timestampMs": 60790,
    "confidence": 0.95
  },
  {
    "text": " मला",
    "startMs": 61000,
    "endMs": 61160,
    "timestampMs": 61080,
    "confidence": 0.95
  },
  {
    "text": " मिळाला",
    "startMs": 61160,
    "endMs": 61580,
    "timestampMs": 61370,
    "confidence": 0.95
  },
  {
    "text": " आहे",
    "startMs": 61580,
    "endMs": 61680,
    "timestampMs": 61630,
    "confidence": 0.95
  },
  {
    "text": " त्याचा",
    "startMs": 61680,
    "endMs": 62520,
    "timestampMs": 62100,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 62520,
    "endMs": 62640,
    "timestampMs": 62580,
    "confidence": 0.95
  },
  {
    "text": " वापर",
    "startMs": 62640,
    "endMs": 63040,
    "timestampMs": 62840,
    "confidence": 0.95
  },
  {
    "text": " यासाठी",
    "startMs": 63040,
    "endMs": 63580,
    "timestampMs": 63310,
    "confidence": 0.95
  },
  {
    "text": " पुरेपूर",
    "startMs": 63580,
    "endMs": 64300,
    "timestampMs": 63940,
    "confidence": 0.95
  },
  {
    "text": " करून",
    "startMs": 64300,
    "endMs": 64640,
    "timestampMs": 64470,
    "confidence": 0.95
  },
  {
    "text": " घेणार",
    "startMs": 64640,
    "endMs": 64920,
    "timestampMs": 64780,
    "confidence": 0.95
  },
  {
    "text": " आहे",
    "startMs": 64920,
    "endMs": 65200,
    "timestampMs": 65060,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 65200,
    "endMs": 65980,
    "timestampMs": 65590,
    "confidence": 0.95
  },
  {
    "text": " माझे",
    "startMs": 65980,
    "endMs": 66360,
    "timestampMs": 66170,
    "confidence": 0.95
  },
  {
    "text": " Communication",
    "startMs": 66360,
    "endMs": 67040,
    "timestampMs": 66700,
    "confidence": 0.95
  },
  {
    "text": " Skills",
    "startMs": 67040,
    "endMs": 67480,
    "timestampMs": 67260,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 67480,
    "endMs": 67960,
    "timestampMs": 67720,
    "confidence": 0.95
  },
  {
    "text": " develop",
    "startMs": 67960,
    "endMs": 68340,
    "timestampMs": 68150,
    "confidence": 0.95
  },
  {
    "text": " करणार",
    "startMs": 68340,
    "endMs": 68700,
    "timestampMs": 68520,
    "confidence": 0.95
  },
  {
    "text": " आहे",
    "startMs": 68700,
    "endMs": 69000,
    "timestampMs": 68850,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 69000,
    "endMs": 69700,
    "timestampMs": 69350,
    "confidence": 0.95
  },
  {
    "text": " hope",
    "startMs": 69700,
    "endMs": 70060,
    "timestampMs": 69880,
    "confidence": 0.95
  },
  {
    "text": " I",
    "startMs": 70380,
    "endMs": 70680,
    "timestampMs": 70530,
    "confidence": 0.95
  },
  {
    "text": " do",
    "startMs": 70680,
    "endMs": 70820,
    "timestampMs": 70750,
    "confidence": 0.95
  },
  {
    "text": " it",
    "startMs": 70820,
    "endMs": 70980,
    "timestampMs": 70900,
    "confidence": 0.95
  },
  {
    "text": " well!",
    "startMs": 70980,
    "endMs": 71280,
    "timestampMs": 71130,
    "confidence": 0.95
  },
  {
    "text": " भलेही",
    "startMs": 71640,
    "endMs": 72180,
    "timestampMs": 71910,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 72180,
    "endMs": 72300,
    "timestampMs": 72240,
    "confidence": 0.95
  },
  {
    "text": " ज्यांच्यासोबत",
    "startMs": 72300,
    "endMs": 72860,
    "timestampMs": 72580,
    "confidence": 0.95
  },
  {
    "text": " काम",
    "startMs": 72860,
    "endMs": 73160,
    "timestampMs": 73010,
    "confidence": 0.95
  },
  {
    "text": " करते",
    "startMs": 73160,
    "endMs": 73620,
    "timestampMs": 73390,
    "confidence": 0.95
  },
  {
    "text": " त्यांच्या",
    "startMs": 73620,
    "endMs": 74200,
    "timestampMs": 73910,
    "confidence": 0.95
  },
  {
    "text": " गोशाळेमध्ये",
    "startMs": 74200,
    "endMs": 74940,
    "timestampMs": 74570,
    "confidence": 0.95
  },
  {
    "text": " ते",
    "startMs": 74940,
    "endMs": 75860,
    "timestampMs": 75400,
    "confidence": 0.95
  },
  {
    "text": " बोलत",
    "startMs": 75860,
    "endMs": 76240,
    "timestampMs": 76050,
    "confidence": 0.95
  },
  {
    "text": " नाहीत",
    "startMs": 76240,
    "endMs": 76620,
    "timestampMs": 76430,
    "confidence": 0.95
  },
  {
    "text": " पण",
    "startMs": 76620,
    "endMs": 77240,
    "timestampMs": 76930,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 77240,
    "endMs": 77460,
    "timestampMs": 77350,
    "confidence": 0.95
  },
  {
    "text": " बोललेलं",
    "startMs": 77460,
    "endMs": 77880,
    "timestampMs": 77670,
    "confidence": 0.95
  },
  {
    "text": " त्यांना",
    "startMs": 77880,
    "endMs": 78180,
    "timestampMs": 78030,
    "confidence": 0.95
  },
  {
    "text": " नक्कीच",
    "startMs": 78180,
    "endMs": 78540,
    "timestampMs": 78360,
    "confidence": 0.95
  },
  {
    "text": " कळतं",
    "startMs": 78540,
    "endMs": 78980,
    "timestampMs": 78760,
    "confidence": 0.95
  },
  {
    "text": " So",
    "startMs": 78980,
    "endMs": 79820,
    "timestampMs": 79400,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 79820,
    "endMs": 80480,
    "timestampMs": 80150,
    "confidence": 0.95
  },
  {
    "text": " अजून",
    "startMs": 80480,
    "endMs": 80980,
    "timestampMs": 80730,
    "confidence": 0.95
  },
  {
    "text": " छान",
    "startMs": 80980,
    "endMs": 81400,
    "timestampMs": 81190,
    "confidence": 0.95
  },
  {
    "text": " कसं",
    "startMs": 81400,
    "endMs": 81760,
    "timestampMs": 81580,
    "confidence": 0.95
  },
  {
    "text": " बोलता",
    "startMs": 81760,
    "endMs": 82160,
    "timestampMs": 81960,
    "confidence": 0.95
  },
  {
    "text": " यावं",
    "startMs": 82160,
    "endMs": 82660,
    "timestampMs": 82410,
    "confidence": 0.95
  },
  {
    "text": " यासाठी",
    "startMs": 82660,
    "endMs": 83660,
    "timestampMs": 83160,
    "confidence": 0.95
  },
  {
    "text": " मी",
    "startMs": 83660,
    "endMs": 83780,
    "timestampMs": 83720,
    "confidence": 0.95
  },
  {
    "text": " काम",
    "startMs": 83780,
    "endMs": 84020,
    "timestampMs": 83900,
    "confidence": 0.95
  },
  {
    "text": " करतेय",
    "startMs": 84020,
    "endMs": 84740,
    "timestampMs": 84380,
    "confidence": 0.95
  },
  {
    "text": " Thank",
    "startMs": 85680,
    "endMs": 86000,
    "timestampMs": 85840,
    "confidence": 0.95
  },
  {
    "text": " you!",
    "startMs": 86000,
    "endMs": 86320,
    "timestampMs": 86160,
    "confidence": 0.95
  },
  {
    "text": " माझे",
    "startMs": 86600,
    "endMs": 87020,
    "timestampMs": 86810,
    "confidence": 0.95
  },
  {
    "text": " पुढचे",
    "startMs": 87020,
    "endMs": 87380,
    "timestampMs": 87200,
    "confidence": 0.95
  },
  {
    "text": " videos",
    "startMs": 87380,
    "endMs": 87700,
    "timestampMs": 87540,
    "confidence": 0.95
  },
  {
    "text": " आणि",
    "startMs": 87700,
    "endMs": 88200,
    "timestampMs": 87950,
    "confidence": 0.95
  },
  {
    "text": " updates",
    "startMs": 88200,
    "endMs": 88600,
    "timestampMs": 88400,
    "confidence": 0.95
  },
  {
    "text": " पाहण्यासाठी",
    "startMs": 88600,
    "endMs": 89260,
    "timestampMs": 88930,
    "confidence": 0.95
  },
  {
    "text": " Please",
    "startMs": 89260,
    "endMs": 89860,
    "timestampMs": 89560,
    "confidence": 0.95
  },
  {
    "text": " follow",
    "startMs": 89860,
    "endMs": 90200,
    "timestampMs": 90030,
    "confidence": 0.95
  },
  {
    "text": " me",
    "startMs": 90200,
    "endMs": 90420,
    "timestampMs": 90310,
    "confidence": 0.95
  },
  {
    "text": " Till",
    "startMs": 90740,
    "endMs": 91180,
    "timestampMs": 90960,
    "confidence": 0.95
  },
  {
    "text": " then,",
    "startMs": 91180,
    "endMs": 91420,
    "timestampMs": 91300,
    "confidence": 0.95
  },
  {
    "text": " bye",
    "startMs": 91420,
    "endMs": 92120,
    "timestampMs": 91770,
    "confidence": 0.95
  },
  {
    "text": " bye!",
    "startMs": 92120,
    "endMs": 92420,
    "timestampMs": 92270,
    "confidence": 0.95
  }
];
