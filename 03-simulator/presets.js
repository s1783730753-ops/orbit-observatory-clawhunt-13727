/* Generated from 02-input/presets.json by tests/sync-input.cjs */
(function(g){const d={
  "schema": 1,
  "units": {
    "distance": "AU",
    "time": "year",
    "velocity": "AU/year",
    "specificEnergy": "AU²/year²",
    "angularMomentum": "AU²/year"
  },
  "mu": 39.47841760435743,
  "dt": 0.000244140625,
  "bounds": {
    "a": [
      0.7,
      2
    ],
    "e": [
      0,
      0.65
    ]
  },
  "presets": [
    {
      "id": "circle",
      "a": 1,
      "e": 0,
      "zh": "环形航迹",
      "en": "Circular orbit"
    },
    {
      "id": "ellipse",
      "a": 1.25,
      "e": 0.35,
      "zh": "中等椭圆",
      "en": "Moderate ellipse"
    },
    {
      "id": "eccentric",
      "a": 1.6,
      "e": 0.65,
      "zh": "高偏心轨道",
      "en": "High eccentricity"
    }
  ],
  "speed": [
    0.0625,
    0.125,
    0.25,
    0.5,
    1
  ],
  "defaultSpeed": 0.25,
  "maxTrail": 1200,
  "trailStride": 16
};if(typeof module!=="undefined"&&module.exports)module.exports=d;else g.OrbitInput=d;})(globalThis);
