# 09: Lightbox

**What to build:** Návštevník klikne na fotku v galérii alebo v ukážke na úvode a fotka sa otvorí na celej obrazovke s popisom. Listuje šípkami, klávesnicou alebo potiahnutím prsta a zavrie ju klávesom Esc alebo tlačidlom. Bez JS vedie klik na najväčší variant fotky.

**Blocked by:** 07

**Status:** resolved (2026-11-25, vetva `feat/09-lightbox`, zlúčená do `feat/06-galeria`)

- [x] Otvorenie z galérie aj z úvodu. Listuje sa v poradí galérie.
- [x] Ovládanie: šípky na obrazovke, ← a → na klávesnici, swipe na mobile, Esc a tlačidlo Zavrieť.
- [x] Prístupnosť: focus trap, focus sa po zavretí vráti na fotku, ktorá lightbox otvorila, tlačidlá majú `aria-label`.
- [x] Popis fotky je pod obrázkom, najviac 2 riadky.
- [x] Pri `prefers-reduced-motion` sa vypnú prechody.
- [x] Bez JS je dlaždica odkaz na najväčší variant.
