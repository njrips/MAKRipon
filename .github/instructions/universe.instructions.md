---
applyTo: "src/features/universe/**/*"
---

Use React Three Fiber as primary scene layer. Lazy-load only after explicit entry. Keep navigation/content in HTML. Scene emits domain events; it does not own canonical content or routing. Prefer reuse/instancing and on-demand rendering; avoid per-frame React state. Pause when hidden, dispose GPU resources, measure download/decode/GPU memory/draw calls/FPS, handle context loss, support mobile, reduced motion, and 2D fallback. WebGPU is never mandatory.
