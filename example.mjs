export const sample = {
  "schema": "cp.product-job.v1",
  "jobId": "example",
  "tenantId": "demo",
  "mode": "standalone",
  "sourceRefs": [
    {
      "id": "syntheticFixture",
      "sha256": "756523e3f4a7a2f5666603aa31541aa7167e9ac6d0331ec38c8ba619a8cd40da"
    }
  ],
  "evidenceClass": "SYNTHETIC",
  "task": {
    "kind": "intervention-comparison",
    "metric": "taskSuccess",
    "direction": "higher",
    "minimumEffect": 0.05,
    "baseline": [
      {
        "caseId": "caseA",
        "value": 1,
        "contextDigest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "budget": 100
      },
      {
        "caseId": "caseB",
        "value": 0.8,
        "contextDigest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "budget": 100
      }
    ],
    "variants": [
      {
        "componentId": "referenceChecker",
        "intervention": "ablation",
        "rows": [
          {
            "caseId": "caseA",
            "value": 0.6,
            "contextDigest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            "budget": 100
          },
          {
            "caseId": "caseB",
            "value": 0.4,
            "contextDigest": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            "budget": 100
          }
        ]
      }
    ]
  }
};
