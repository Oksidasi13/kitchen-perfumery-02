// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Counter: beginner parfum inspired by Black Opium's public notes. Makes ~30 g at 20% strength.

Weigh on a 0.01 g scale into a clean glass beaker:
- Vanilla absolute 2.0 g
- Coffee CO2 extract 1.3 g
- Jasmine absolute 0.6 g
- Orange blossom absolute 0.6 g
- Patchouli essential oil 0.4 g
- Cedarwood essential oil 0.4 g
- Pink pepper CO2 extract 0.35 g
- Pear ester (ethyl decadienoate) 0.35 g
- Perfumer's alcohol (96% ethanol) 24 g

Absolutes are thick: warm the closed bottles in warm water 5 minutes so they pour. Add fragrance materials first, then alcohol. Stir with a glass rod until dissolved, pour into a dark glass spray bottle, cap tightly.

Macerate 3 weeks in a cool dark cupboard, shaking gently daily; the coffee-vanilla base rounds out and the alcohol sharpness fades. Chill overnight and decant if sediment forms.

Patch test first: one spray on the inner elbow, wait 24 hours; skip it if skin itches or reddens. Keep from eyes, flames, children.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
