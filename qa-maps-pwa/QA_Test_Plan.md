# Sprint 1 – QA Test Plan
**Project:** 24x7 Hyperlocal Verified Emergency & Night-Time Essential Finder  
**Tester:** Digvijay Shardul (Member 4 – QA, Maps & PWA)  
**Environment:** Google Chrome (Desktop), VS Code Live Server (localhost), Dummy Data  

| TC ID | Test Scenario | Steps | Expected Result | Status |
|---|---|---|---|---|
| TC-01 | GPS Permission Denied | 1. Open app on localhost.<br>2. Click "Get My Location".<br>3. Click "Block / Deny" on browser popup.<br>4. Verify Manual Search input works. | App should not crash; proper error message about permission denied should appear; Manual Location Search should remain usable. | Pass / Fail |
| TC-02 | No Services Nearby | 1. Set valid user coordinates.<br>2. Use dummy coordinates with no services nearby (e.g., ocean/empty zone).<br>3. Trigger search. | App displays `"No services found nearby"` cleanly. | Pass / Fail |
| TC-03 | Distance Sorting | 1. Create 5 dummy services at different distances (0.5 km, 1.2 km, 2.0 km, 3.5 km, 5.0 km).<br>2. Perform nearby search. | Services appear sorted in ascending order of distance (closest service first). | Pass / Fail |
| TC-04 | Open / Closed Status | 1. Set Service A = `Open`.<br>2. Set Service B = `Closed`.<br>3. Set Service C = `Unverified`.<br>4. Check UI badges. | Each service displays its exact corresponding status clearly. | Pass / Fail |
| TC-05 | Four-Hour Expiry | 1. Mark a provider as `Open`.<br>2. Simulate timestamp > 4 hours in testing environment.<br>3. Refresh listing. | Expired listing must change to `Unverified` and should not show as `Verified Open`. | Pass / Fail |