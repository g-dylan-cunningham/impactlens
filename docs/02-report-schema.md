Report v0 fields (recommended):
* meta: { runId, timestamp, corpus, analyzerVersion }
* change: { id, description, filesChanged[], diffSummary? }
* impact:
    * directServices[] (service ids)
    * transitiveServices[]
    * filesTouchedByService{[serviceId]: string[]}
* risks[]: array of { type, severity, statement, evidenceIds[] }
* recommendations[]: { action, rationale, evidenceIds[] }
* evidence[]: { id, kind, path, excerpt, locator }
* confidence: { overall, reasons[] }
* limits[]: strings (“No API specs found”, “Dependency graph incomplete”)
Also define severity and confidence enums.