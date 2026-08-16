# Voxel Core

`@procura/voxel-core` is the framework-agnostic visualization layer for Voxel
packing results. It translates Voxel's self-contained JSON response into
Three.js objects without depending on React, Atlas, catalogs, stores, or a
backend connection.

## Installation

Install a tagged release directly from GitHub:

```bash
npm install github:chl-latam/voxel-core#v0.2.0 three
```

Or declare it with its package name:

```json
{
  "dependencies": {
    "@procura/voxel-core": "github:chl-latam/voxel-core#v0.2.0",
    "three": "^0.180.0"
  }
}
```

## Why “Voxel”?

A voxel is the basic unit of three-dimensional space. The name reflects the
product's work with volume, position, orientation, and spatial arrangements.

## Boundaries

- Voxel API calculates packing.
- Voxel Core validates visual assumptions and builds Three.js scene objects.
- Voxel React will manage React lifecycle, canvas, camera, controls, and UI.
- Atlas will manage stores, products, temporary boxes, and simulation workflow.

Voxel uses X for width, Y for depth, and Z for height. Three.js uses Y as its
vertical axis, so Voxel Core performs the visual mapping `(x, y, z) → (x, z, y)`.
The source packing result is never mutated.

Items render with slightly translucent faces and individual edge outlines by
default, making adjacent units and stacked products easier to distinguish. The
appearance can be customized without changing packing geometry:

```ts
createPackingGroup(box, {
  itemOpacity: 0.86,
  showItemEdges: true,
  itemEdgeColor: "#1f2937",
  itemEdgeOpacity: 0.55,
});
```

## Development

```bash
npm install
npm run check
```

## License

MIT © CHL Group
