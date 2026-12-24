import type {Part} from './design';

export interface Chapter {
    id: string;
    eyebrow: string;
    title: string;
    subtitle: string;
}

/** A numbered rule; the page numbers it by position. */
export interface Rule {
    name: string;
    rule: string;
}

export interface Readout {
    label: string;
    value: string;
}

export interface Stage {
    name: string;
    measure: string;
    note: string;
}

export interface Lane {
    name: string;
    stages: Stage[];
}

export interface Snippet {
    caption: string;
    code: string;
}

export interface Field {
    name: string;
    bits: number;
    note: string;
}

export const project = {
    name: 'TAERRA',
    kicker: 'Live map for Paper and Fabric',
    standfirst: 'The whole world, in under three minutes.',
    lede: 'A live web map for Minecraft: a plugin on Paper servers, a mod on Fabric servers and in singleplayer, and the same mod brings the map into the game. It reads the world straight from its region files, renders a top-down map and an isometric view from all four corners, and keeps both current while people play, without the game noticing it is there.',
    status: 'Released in early access on Modrinth, plugin and mod alike, with the source public on GitHub. Still running live on Corpium, where it was proven under real players, real builds and real terrain.',
    closing:
        'TAERRA is free in singleplayer and on any server, it is on Modrinth, and it is still running live on Corpium. Open the map and try to break it.',
    mapUrl: 'https://map.corpium.net',
    downloadUrl: 'https://modrinth.com/project/taerra',
    icon: ['M10 6.6795H42L36 17.0718 44 30.9282 38 41.3205H6L12 30.9282 4 17.0718Z', 'M4 17.0718H36', 'M12 30.9282H44']
};

export const chapters: Chapter[] = [
    {
        id: 'benchmark',
        eyebrow: 'The number',
        title: 'All of it, in 2:21.',
        subtitle:
            'Corpium’s main world has a 6,000-block radius. TAERRA renders all of it, top-down and isometric from all four corners, at every zoom level. On the same machine, one of the most widely used map plugins needed more than sixteen hours for the same world, and drew less.'
    },
    {
        id: 'principles',
        eyebrow: 'Principles',
        title: 'Five goals, eight refusals.',
        subtitle:
            'The goals have barely changed since the first line was written. What TAERRA refuses to do matters as much: every refusal bought the renderer room to be fast.'
    },
    {
        id: 'pipeline',
        eyebrow: 'Pipeline',
        title: 'Every arrow moves less.',
        subtitle:
            'Two lanes feed one renderer. A full render walks the region files on disk; a live refresh takes chunks the server already holds in memory. Both end in the same sampler, the same cache and the same encoder.'
    },
    {
        id: 'reading',
        eyebrow: 'Reading the world',
        title: 'Read the disk, not the server.',
        subtitle:
            'Most map plugins either ask the server for chunks, which loads them and competes with players for the main thread, or run a second process with its own copy of the world. TAERRA reads the Anvil region files directly, from its own threads, while the server keeps running.'
    },
    {
        id: 'runs',
        eyebrow: 'Columns as runs',
        title: 'Surfaces, not blocks.',
        subtitle:
            'A chunk holds 98,304 blocks and the map cares about very few of them. Each of its 256 columns is sampled from the top down into runs: vertical stretches of one full-cube material. Everything else rests on this.'
    },
    {
        id: 'topdown',
        eyebrow: 'Top-down',
        title: 'One pixel per block, read as ground.',
        subtitle:
            'A top-down tile is 64 × 64 blocks at one pixel each, stored at native size and scaled up in the browser without smoothing. A flat colour per block reads like a spreadsheet, so four cheap passes make it read like terrain.'
    },
    {
        id: 'isometric',
        eyebrow: 'Isometric',
        title: 'Decide what not to draw.',
        subtitle:
            'The classic 2:1 pixel-art projection, 8 px per block at zoom 0, three flat polygons per block. The renderer is fast not because it draws polygons quickly, but because most of them are never drawn at all.'
    },
    {
        id: 'light',
        eyebrow: 'Light',
        title: 'Expensive maths, computed once.',
        subtitle:
            'Trailer lighting: a warm sun and a cool sky, mixed in linear light and pushed through OKLab with a 1.2× chroma boost, so shadows go blue-violet instead of muddy grey. Three cube roots, three powers and three sRGB encodes per colour: far too much to spend per pixel.'
    },
    {
        id: 'scheduling',
        eyebrow: 'Scheduling',
        title: 'The order is the optimisation.',
        subtitle:
            'A fast renderer still makes a slow render if it reads the same data three times. Much of the speed is the order in which things happen, which is the part nobody draws diagrams of.'
    },
    {
        id: 'live',
        eyebrow: 'Live updates',
        title: 'Small, bounded, batched.',
        subtitle:
            'When a block changes, TAERRA works out exactly which tiles could look different. Nothing else is touched, and nothing is drawn until the interval comes round.'
    },
    {
        id: 'writing',
        eyebrow: 'Writing less',
        title: 'Same bytes, no write.',
        subtitle:
            'The cheapest write is the one that never happens. Every stage after the renderer exists to find out whether anything actually changed.'
    },
    {
        id: 'picking',
        eyebrow: 'Pick buffers',
        title: 'The block under the cursor.',
        subtitle:
            'Top-down, a cursor maps straight to world coordinates. In isometric a screen point is a line through the world, and guessing sea level is right on flat ground and wrong everywhere else. The renderer knows the answer, because it wrote every pixel.'
    },
    {
        id: 'fog',
        eyebrow: 'Fog of war',
        title: 'Hidden on the server.',
        subtitle:
            'Staff can draw regions over the map and keep them under cloud until a player walks in. Hiding them in the browser would be easy and useless, because the terrain would still be in the tile, one devtools panel away. Terrain under full cover never leaves the server.'
    },
    {
        id: 'frontend',
        eyebrow: 'The frontend',
        title: 'A map people leave open.',
        subtitle:
            'The renderer is half the product. The other half is a tab people keep on a second monitor, send links to and use to find their friends: Leaflet, plain ES modules and no build step, so what is in the jar is what the browser runs.'
    },
    {
        id: 'access',
        eyebrow: 'Access',
        title: 'No passwords, no second login.',
        subtitle:
            'Some of the map is only for some people, which means knowing who is looking. That takes no accounts, no passwords and no e-mail addresses: a Minecraft account is the identity, and the login starts in game.'
    },
    {
        id: 'platforms',
        eyebrow: 'Platforms',
        title: 'One core, two thin shells.',
        subtitle:
            'TAERRA began as a Paper plugin. The map now lives in a core of its own, and Paper and Fabric are thin layers around it: the same renderer, web server and commands run as a plugin on Paper, and as a mod on a Fabric server or in singleplayer.'
    },
    {
        id: 'ingame',
        eyebrow: 'In game',
        title: 'The map, in the game.',
        subtitle:
            'The Fabric mod also brings the map into the client: a minimap, a full-screen world map and waypoints standing in the world. Its screens render no terrain. They draw the tiles the server already made, through the same API the browser uses, and in singleplayer that server is the one inside the game.'
    },
    {
        id: 'colours',
        eyebrow: 'Colours',
        title: 'Taken from the game itself.',
        subtitle:
            'The last piece runs before TAERRA is even built. A small Python tool generates the block data from the vanilla client assets for the target version, and nothing in it is maintained by hand.'
    },
    {
        id: 'log',
        eyebrow: 'The log',
        title: 'What did not pay off.',
        subtitle: 'Honest notes from the development log, and the three things still on the list.'
    },
    {
        id: 'stack',
        eyebrow: 'Stack',
        title: 'One jar.',
        subtitle:
            'One jar for Paper, one for Fabric, each with the web server inside. The tiles are plain files on disk, nothing else has to be running, and players never need the mod to open the map.'
    }
];

/* ---- The number ---------------------------------------------------------- */

export const headline: Readout[] = [
    {label: 'Full render', value: '2:21'},
    {label: 'Established plugin', value: '16 h+'},
    {label: 'Faster, wall-clock', value: '>400×'},
    {label: 'Chunks', value: '~440k'}
];

export const benchmark = [
    {measure: 'World', taerra: '6,000-block radius, up to 12,000 × 12,000 blocks', other: 'Same'},
    {measure: 'Views', taerra: 'Top-down + isometric × 4 rotations', other: 'Top-down + one 3D view'},
    {measure: 'Full render', taerra: '2 min 21 s', other: '16 h+'},
    {measure: 'Hardware', taerra: 'Intel Core Ultra 7 265, 64 GB RAM', other: 'Same'}
];

/** `value: null` is a figure not yet measured; the page shows it as pending. */
export const figures: {measure: string; value: string | null; note: string}[] = [
    {measure: 'Top-down tile', value: null, note: '64 × 64 blocks'},
    {measure: 'Isometric tile', value: null, note: '256 × 256 px'},
    {measure: 'Render threads', value: null, note: 'Half the cores by default, a quarter in singleplayer'},
    {measure: 'Disk usage', value: null, note: 'For the benchmark world'},
    {measure: 'Main-thread cost', value: '~2 ms / tick', note: 'During live refresh; zero during full renders'}
];

/** The four verbs, each pointing at the chapter that does it. */
export const motto = [
    {verb: 'Read less', chapter: 'reading'},
    {verb: 'Store less', chapter: 'runs'},
    {verb: 'Draw less', chapter: 'isometric'},
    {verb: 'Write less', chapter: 'writing'}
];

/* ---- Principles ---------------------------------------------------------- */

export const goals: Rule[] = [
    {
        name: 'A map, not a screenshot',
        rule: 'Readable terrain, clear relief, water that shows its depth. One flat colour per block, lit like a painting rather than shaded like a render.'
    },
    {
        name: 'Both views are first-class',
        rule: 'The top-down map is for finding the way; the isometric view is for showing off what people built. Neither is bolted on, and both have to read as the same map.'
    },
    {
        name: 'The server must not notice',
        rule: 'No chunk loading, no chunk generation, no unbounded work on the main thread. A full render of a large world is something to start on a Tuesday afternoon, not schedule for 4 a.m.'
    },
    {
        name: 'Nothing changed, nothing costs',
        rule: 'A creeper crater redraws that hill, not the region around it. A re-render that comes out byte-identical is never downloaded again.'
    },
    {
        name: 'Correct by construction',
        rule: 'Block colours and shapes come from the game’s own assets, not from a hand-kept spreadsheet that drifts with every Minecraft update.'
    }
];

export const refusals: Part[] = [
    {
        name: 'No 3D, no textures',
        kind: 'PNG tiles',
        note: 'No WebGL either: the map is plain image tiles. Any browser on any phone can show it, and the server does the work once instead of every client doing it every frame.'
    },
    {
        name: 'No real geometry',
        kind: 'Full cubes',
        note: 'Slabs, stairs, walls, fences and panes all draw as cubes. At 4–16 px per block a stair’s step is noise, and the stylised cube is why a chunk fits in ~19 KB.'
    },
    {
        name: 'No style toggles',
        kind: 'One look',
        note: 'Lighting, sun angle and palette are fixed. The style is part of the product, and no configuration means no combinations to test and no cache keys to multiply.'
    },
    {
        name: 'No per-face shadows',
        kind: 'Per column',
        note: 'Shadows are decided per column top-down, and per run and face band in isometric, never per pixel. There is no block light either: light sources glow, but they light nothing around them. Night mode and torchlight are on the someday list, not the roadmap.'
    },
    {
        name: 'No on-demand rendering',
        kind: 'File reads',
        note: 'A tile request is a file read. A tile that does not exist yet answers “nothing here”, and the pipeline catches up when it gets there. Anyone who can open the map can ask for any tile, so no request may buy CPU time.'
    },
    {
        name: 'No realtime by default',
        kind: '15 min',
        note: 'Changes are recorded instantly and rendered on an interval. A tile edited four hundred times in that window renders once. In singleplayer the interval is 30 seconds.'
    },
    {
        name: 'No accounts',
        kind: 'In game',
        note: 'No passwords and no separate admin login. A Minecraft account is the identity, and settings change in game or on a settings page behind that same identity.'
    },
    {
        name: 'No outside services',
        kind: 'One jar',
        note: 'No database required, no CDN, no Folia for now. One jar with an embedded web server, and tiles as plain files on disk. A host that limits disk space can keep them in MariaDB or MySQL instead, but nothing needs it.'
    }
];

/* ---- Pipeline ------------------------------------------------------------ */

export const lanes: Lane[] = [
    {
        name: 'Full render',
        stages: [
            {name: 'Header scan', measure: '4 KiB / region', note: 'Which chunks exist, without reading one.'},
            {name: 'Z-order plan', measure: 'Morton curve', note: 'Neighbouring regions render close together.'},
            {name: 'Selective read', measure: '5 NBT fields', note: 'Everything else is skipped in the stream.'},
            {name: 'Run sampler', measure: '256 columns', note: 'Surfaces kept, interiors swallowed.'},
            {name: 'Column cache', measure: '~19 KB / chunk', note: 'One structure behind both renderers.'},
            {name: 'Top-down', measure: '64 × 64 blocks', note: 'Measures the heights isometric needs.'},
            {name: 'Isometric', measure: '4 rotations', note: 'Queued from those heights, right behind.'},
            {name: 'Fog layers', measure: 'Per region', note: 'Only the pixels a discovery would change.'},
            {name: 'Zoom pyramid', measure: '64 → 1', note: 'Top-down composed in memory from tiles still held.'},
            {name: 'Indexed PNG', measure: 'FNV-1a hash', note: 'Unchanged bytes stop here.'},
            {name: 'Disk and socket', measure: 'Caffeine / Javalin', note: 'Served to Leaflet, pushed as tile_updated.'}
        ]
    },
    {
        name: 'Live refresh',
        stages: [
            {name: 'Block changes', measure: 'Tile maths', note: 'Only tiles that could look different.'},
            {name: 'Change buffer', measure: '15 min', note: 'Deduplicated: many edits, one render.'},
            {
                name: 'Live lane',
                measure: '16 tiles / batch',
                note: 'Small batches, served ahead of any full render.'
            },
            {
                name: 'Chunk snapshot',
                measure: '2 ms / tick',
                note: 'From memory, since the region may not be saved yet.'
            },
            {name: 'Run sampler', measure: 'Joins at 04', note: 'Same sampler, same cache, same encoder.'}
        ]
    }
];

/* ---- Reading the world --------------------------------------------------- */

export const reading: Readout[] = [
    {label: 'Read per region to plan', value: '4 KiB'},
    {label: 'To plan the main world', value: '~2.3 MB'},
    {label: 'Reads per chunk, per view', value: '1'},
    {label: 'NBT fields kept', value: '5'}
];

export const headerScan: Snippet = {
    caption: 'Java / The header scan',
    code: `for (int index = 0; index < 1024; index++) {
  if (header[index * 4] == 0 && header[index * 4 + 1] == 0 && header[index * 4 + 2] == 0) {
    continue; // chunk never generated
  }
  zoom0Tiles.add(TileGeometry.chunkToTile(regionX * 32 + index % 32, regionZ * 32 + index / 32, 0, world));
}`
};

export const collectFields: Snippet = {
    caption: 'Java / Five fields, the rest skipped',
    code: `CollectFields fields = new CollectFields(
    new FieldSelector(ListTag.TYPE, "sections"),
    new FieldSelector(IntTag.TYPE, "xPos"),
    new FieldSelector(IntTag.TYPE, "zPos"),
    new FieldSelector(StringTag.TYPE, "Status"),
    new FieldSelector(StringTag.TYPE, "status"),   // its name since 26.4
    new FieldSelector(IntTag.TYPE, "DataVersion"));
NbtIo.parse(input, fields, NbtAccounter.create(64L << 20));`
};

export const sections: Part[] = [
    {
        name: 'Palette',
        kind: 'Once',
        note: 'Resolved to materials and a parallel air flag, once per section.'
    },
    {
        name: 'All air',
        kind: 'Palette only',
        note: 'A section whose palette holds only air is skipped without unpacking a single index.'
    },
    {
        name: 'All full',
        kind: 'Palette, lazily',
        note: 'If every palette entry is a full cube, the section is solid throughout. The next chapter is why that matters.'
    },
    {
        name: 'Indices',
        kind: 'On first touch',
        note: 'Unpacked into a short[4096] once, then indexed directly. Sections the sampler never touches stay packed.'
    },
    {
        name: 'Biomes',
        kind: 'One at a time',
        note: 'Unpacked per lookup, because the sampler only ever asks for one or two per column. Since 26.4 the game stores one per block instead of one per 4 × 4 × 4 cell, and the reader handles both.'
    }
];

/* ---- Columns as runs ----------------------------------------------------- */

export const runs: Readout[] = [
    {label: 'Blocks per chunk', value: '98,304'},
    {label: 'Columns sampled', value: '256'},
    {label: 'Cached per chunk', value: '~19 KB'},
    {label: 'Cache, share of the heap', value: '2%'}
];

/**
 * The column drawn in the figure, top to bottom. `null` material is air.
 * `span` is the drawn height: the figure is a schematic, not to scale.
 */
export const column: {material: string | null; top: number; bottom: number; span: number}[] = [
    {material: null, top: 90, bottom: 75, span: 16},
    {material: 'oak_leaves', top: 74, bottom: 71, span: 20},
    {material: null, top: 70, bottom: 68, span: 12},
    {material: 'grass_block', top: 67, bottom: 67, span: 10},
    {material: 'dirt', top: 66, bottom: 63, span: 18},
    {material: 'stone', top: 62, bottom: -64, span: 40}
];

export const layout = [
    {field: 'runOffsets', type: 'int[257]', holds: 'Column i owns runs off[i] up to off[i + 1]'},
    {field: 'runTopY', type: 'short[]', holds: 'Top of each run'},
    {field: 'runBottomY', type: 'short[]', holds: 'Bottom of each run'},
    {field: 'runBlockId', type: 'int[]', holds: 'One block id per run, an index straight into the colour table'},
    {field: 'capBlockId', type: 'int[]', holds: 'Per column: the flower, grass or snow painted on top'},
    {field: 'columnBiome', type: 'Biome[]', holds: 'Per column'},
    {field: 'minTopY, maxTopY', type: 'int, int', holds: 'Packed into one long for the height index'},
    {field: 'mist', type: 'int[] or null', holds: 'Per column: fog height, density and veil, only near fog'}
];

export const shortcuts: Rule[] = [
    {
        name: 'All-air sections, skipped whole',
        rule: 'One mask jumps to the section base. Sky, floating islands and the air above an ocean cost one palette check each.'
    },
    {
        name: 'All-full sections, swallowed whole',
        rule: 'In an interior column whose run reaches the top of a section built only of full cubes, every block is enclosed on six sides and can never be seen. The run grows by sixteen without reading a block, and most deep terrain goes this way.'
    },
    {
        name: 'Hidden runs, merged after',
        rule: 'A last pass folds each interior run whose four neighbours are solid across its full height into the run above. Ore veins and sealed caves vanish into one stone run, and four cursors that only ever move down keep the pass linear.'
    }
];

export const swallow: Snippet = {
    caption: 'Java / Sixteen blocks, zero reads',
    code: `if (interior && (y & 15) == 15 && runBlockId != BlockTypes.NONE && !Fluids.isFluid(runBlockId)
    && runBottomY == y + 1 && source.isSectionAllFull(y, shapes)) {
  y &= ~15;
  runBottomY = y;   // absorb 16 blocks, zero reads
  continue;
}`
};

export const thin: Part[] = [
    {
        name: 'Ground cover',
        kind: 'Cap material',
        note: 'Flowers, grass, carpets and snow layers up to two tall colour the top face beneath them. A meadow reads as a meadow and keeps its relief.'
    },
    {
        name: 'Tall stacks',
        kind: 'Runs',
        note: 'Sugar cane and tall bamboo become runs of their own, so they stand up in the isometric view.'
    },
    {
        name: 'Submerged plants',
        kind: 'Water',
        note: 'Seagrass and kelp are sampled as water, so a kelp forest does not punch holes in the ocean.'
    },
    {
        name: 'The Nether',
        kind: 'Under the roof',
        note: 'In a world with a ceiling the column top is the first solid block under two blocks of open space, so the map shows cavern floors instead of one bedrock rectangle.'
    }
];

export const heightIndex: string[] = [
    'Every sampled chunk leaves its lowest and highest top behind, packed into one long in a per-world map. It costs 16 bytes per chunk, is never evicted, and outlives the cache that produced it.',
    'Three systems use it to skip work. The isometric renderer culls chunks that cannot reach a tile before loading them; shadow and occlusion rays stop once they rise above the highest terrain nearby; and invalidation bounds a block change vertically, so an edit at y = 64 does not dirty tiles for the whole build height.'
];

/* ---- Top-down ------------------------------------------------------------ */

export const passes: Part[] = [
    {
        name: 'Terracing',
        kind: 'Drop ≤ 8',
        note: 'Where a block drops away to +X or +Z, its side colour, lit as the matching isometric face, is blended in by the height of the drop. Cliffs pick up the brown of a grass block’s side, and the map becomes the isometric view seen from straight above.'
    },
    {
        name: 'Occlusion',
        kind: '1.00 → 0.76',
        note: 'The number of taller neighbours among the eight around a block sets an occlusion factor. Valleys darken and ridges stand out.'
    },
    {
        name: 'Sun shadows',
        kind: '45°, 32 steps',
        note: 'Traced through the tile’s own surface grid, sampled with a margin as wide as the sun’s reach, so no step has to look up a chunk. Fixed point throughout: two multiply-shifts and a lookup per step, no floating point and no trigonometry.'
    },
    {
        name: 'Water depth',
        kind: '4-block bands',
        note: 'Shaded from the bed’s height field rather than the flat surface, then tinted in depth bands that push deep water toward blue. The shallowest water picks up a pale turquoise glint.'
    }
];

export const terrace: Snippet = {
    caption: 'Terracing / One blend per pixel',
    code: `colour = (top·2 + sideX·dropX + sideZ·dropZ) / (2 + dropX + dropZ)`
};

export const sun: Snippet = {
    caption: 'Java / The sun, in fixed point',
    code: `static final int SUN_STEP_X = 809, SUN_STEP_Z = -627;   // ≈ unit vector × 1024
// step k samples (x + k·809 >> 10, z − k·627 >> 10) at height topY + k
// isometric rays climb ⌈k/2⌉ per step instead, for up to 64 steps`
};

/* ---- Isometric ----------------------------------------------------------- */

export const culling: Rule[] = [
    {
        name: 'Per tile',
        rule: 'Once every screen column is painted from the top row down, the tile is finished and the chunk loop ends.'
    },
    {
        name: 'Per chunk',
        rule: 'A chunk’s screen bounds come from its known highest top, not the world height. If the whole footprint sits under the skyline, the chunk is never fetched from the cache or read from disk.'
    },
    {
        name: 'Per run',
        rule: 'Walking down a column, the first run whose top row is already covered ends it. Everything below is hidden too.'
    }
];

export const frontToBack: string[] = [
    'The painter’s algorithm draws back to front and lets near things overwrite far ones. In a dense world nearly everything it draws is overwritten, so nearly all of its work is wasted.',
    'TAERRA draws front to back, and a pixel that is set is never written again. In this projection nearer simply means a larger x + z in rotated space, so chunks are sorted by that sum and columns walk the anti-diagonals from 30 down to 0. No depth buffer, and no sort per pixel or per block.'
];

export const skyline =
    'Write-once pixels only save the writes. The real saving is knowing, before doing any work, that something is hidden. For every screen column the renderer keeps the row from which each pixel down to the bottom of the tile is already painted: the skyline. Whatever lies farther away, with its whole footprint under that line in every column it touches, cannot be seen. After each face the line is pulled up through pixels that were already set, so coverage from separate objects joins up.';

export const paint: Snippet = {
    caption: 'Java / Write once',
    code: `void paint(int index, int color, int depth, int blockY, int submergedExtra) {
  if (pixels[index] != 0) return;  // something nearer already owns this pixel
  ...
}`
};

export const iso: Part[] = [
    {
        name: 'Candidates, solved',
        kind: 'Sum and difference',
        note: 'A tile’s screen x-range fixes a range of rotatedX − rotatedZ, and its y-range, with the world’s height range, fixes a range of their sum. The chunks that can land on it are exactly the points where the two share a parity: a tight diamond, no wasted tests, narrowed further per chunk by the height index.'
    },
    {
        name: 'Exposed faces only',
        kind: 'Cursor walk',
        note: 'A side face is drawn only where the neighbouring column leaves it exposed, so a wall beside a hill is drawn from the hilltop up. Rows that come out the same colour merge into one span.'
    },
    {
        name: 'Water to see into',
        kind: '0.8 · (1 − 0.5ᵈ)',
        note: 'Water wets pixels without claiming them, and whatever solid is drawn behind is blended by depth. Reefs glow turquoise, trenches fade to navy, and a sunken build shows through.'
    },
    {
        name: 'Four rotations',
        kind: 'One renderer',
        note: 'Rotation is a transform applied at the edges; the renderer only ever sees rotated space. Each rotation is its own pyramid on disk, rendered, invalidated and served on its own.'
    }
];

/* ---- Light --------------------------------------------------------------- */

export const lightKey: string[] = [
    'The inputs, though, are tiny and discrete: a colour, one of five faces (top, the two sides, a glowing face and a water surface), up to eight taller neighbours or blocked rays, shadowed or not, and one of three contact levels. All of them pack into a single long, and a hash map per thread remembers the answer.',
    'After the first few tiles the hit rate is effectively 100%, and lighting costs one lookup per face. Zero doubles as the missing sentinel for free, because a lit opaque colour always carries full alpha. Bounce light gets a cache of its own, keyed by the lit colour, the ground in front and the contact level.'
];

export const key: Field[] = [
    {name: 'Colour', bits: 32, note: 'ARGB'},
    {name: 'Face', bits: 3, note: 'Top, +X, +Z, glow, water'},
    {name: 'Taller', bits: 4, note: '0–8'},
    {name: 'Shadow', bits: 1, note: 'Yes / no'},
    {name: 'Contact', bits: 2, note: '3 levels'}
];

export const shading: Part[] = [
    {
        name: 'Occlusion per run',
        kind: '8 compares',
        note: 'Neighbouring bed heights are gathered once per column and compared against each run’s top, so the floor of a shaft is darker than the ground above it.'
    },
    {
        name: 'Enclosure',
        kind: '8 rays, 12 blocks',
        note: 'Side faces cast eight short rays from the air in front of them, climbing a block with every step, and count the hits. Each ray stops at the highest terrain along its path. Alleys and courtyards darken on their own.'
    },
    {
        name: 'Contact',
        kind: '1–2 rows',
        note: 'Where a wall meets the ground its lowest rows get a darker sky term, which grounds a building without real occlusion.'
    },
    {
        name: 'Sun shadows',
        kind: 'Through the runs',
        note: 'Marched through the full run data rather than the height field, up to 64 steps, so overhangs cast their shadows correctly.'
    },
    {
        name: 'Bounce',
        kind: 'From the ground',
        note: 'The lowest rows of a wall pick up light reflected off the ground in front of it, multiplied in linear light, so a wall above sand warms and a wall above grass turns faintly green.'
    },
    {
        name: 'Glow',
        kind: 'Light level ≥ 3',
        note: 'Blocks that emit light, from torches to lava and glowstone, are drawn at full brightness on every face and never shadowed.'
    },
    {
        name: 'Water glints',
        kind: 'Sheen',
        note: 'Sunlit water surfaces take a faint sheen of sunlight on top of their colour, and shadowed water does not.'
    },
    {
        name: 'Highlights',
        kind: 'Soft shoulder',
        note: 'Above 85% of full brightness, each channel rolls off along a curve instead of clipping, so sunlit snow stays white rather than turning cream.'
    }
];

export const cutoff =
    'Every ray first learns how high it could possibly hit. A top-down tile is split into 16 × 16 cells, each holding the highest ground in it and in the strip toward the sun; an isometric ray takes the highest top of every chunk in the box its path spans, capped by the highest top the height index knows within reach of the chunk being drawn. A ray stops as soon as it rises above that line. In open terrain, which is most of any world, it gives up after a step or two instead of marching all thirty-two, or sixty-four.';

/* ---- Scheduling ---------------------------------------------------------- */

export const scheduling: Readout[] = [
    {label: 'Tiles per full-render batch', value: '64'},
    {label: 'Tiles per region', value: '8 × 8'},
    {label: 'Dispatcher tick', value: '20 ms'},
    {label: 'Tiles per live batch', value: '16'}
];

export const order: Rule[] = [
    {
        name: 'Batches follow region files',
        rule: 'A batch is a seed tile and up to 63 more of the same priority, world, view and rotation in the same region; live batches stop at 16, and when the queue runs short, batches shrink to as few as four so that every thread has work. A region is 512 × 512 blocks, exactly 8 × 8 tiles: one open file, one hot set of chunks, one worker.'
    },
    {
        name: 'The world walks a Z-order curve',
        rule: 'Inside a region, tiles run back and forth like an ox ploughing. The regions themselves are sorted by Morton code, so neighbours render close together in time and the halo one sampled is still cached when the next one needs it.'
    },
    {
        name: 'Isometric follows the ground',
        rule: 'Early versions queued isometric tiles for the full height range and produced three to four times more tiles than had anything in them, in each of four rotations. Now they are queued from the heights their chunks were just measured at, per chunk rather than per tile, and pushed to the front, so they render right behind top-down while those chunks are still cached.'
    },
    {
        name: 'The pyramid is built in memory',
        rule: 'A finished top-down batch composes its own zoom levels from the images it still holds, 64 to 16 to 4 to 1, and queues only the top. Isometric and live tiles queue their parents one by one. Each parent pixel averages the four beneath it in linear light, weighted by alpha, so zoomed-out terrain keeps its true brightness instead of whichever block a point sample happened to land on.'
    },
    {
        name: 'Two pools that share',
        rule: 'A base pool and a zoom pool, half the cores by default and at least two left for the server. An idle worker takes the other pool’s work, and a finished batch dispatches at once instead of waiting for the next tick.'
    }
];

export const queue = [
    {lane: 'Live, zoom 0', work: 'Tiles a change touched', note: 'Batches of up to 16, ahead of everything else'},
    {lane: 'Full render, zoom 0', work: 'Every tile that exists', note: 'Region batches on the Z-order curve'},
    {lane: 'Live, parent', work: 'Zoom levels above a change', note: 'Recomposed from the tiles below'},
    {lane: 'Full render, parent', work: 'Above each pyramid top', note: 'One zoom task per finished batch'}
];

export const nothingLost =
    'A tile dirtied again while it is rendering is remembered and re-queued the moment the current render lands, so no change is lost to a race. On shutdown the whole queue, in-flight tiles included, is written atomically to JSON, and a restart picks up where it stopped.';

/* ---- Live updates -------------------------------------------------------- */

export const live: Readout[] = [
    {label: 'Default interval', value: '15 min'},
    {label: 'Main-thread budget', value: '2 ms'},
    {label: 'Checks per tick, max', value: '4,096'},
    {label: 'Shadow halo, blocks', value: '32'}
];

export const liveSteps: Rule[] = [
    {
        name: 'Work out the tiles',
        rule: 'Top-down: the column’s tile, a one-block halo for occlusion and terracing, and 32 blocks toward the sun, because a new tower casts its shadow that way. Isometric: the chunk’s footprint in each rotation, bounded by the height index and the changed range, extended by the shadow’s reach.'
    },
    {
        name: 'Catch what events miss',
        rule: 'WorldEdit writes blocks past the usual path, so TAERRA wraps each edit session and records every column it touches with the lowest and highest y changed, handing them over once on the next tick. Plugins and mods that write chunks directly report changes through the API, block by block or as a box, from any thread.'
    },
    {
        name: 'Buffer and deduplicate',
        rule: 'Tile coordinates collect in a set that flushes into the live lane once per interval. However often a tile changes in that window, it renders once.'
    },
    {
        name: 'Snapshot from memory',
        rule: 'The region file may not be saved yet, so changed chunks are captured on the main thread under a 2 ms budget, then sampled on a worker by the same sampler into the same cache. A chunk on its way out of memory is still caught there, and one already gone is read back through the game’s own chunk storage, which knows about writes still waiting for the disk.'
    },
    {
        name: 'Wait out pre-generation',
        rule: 'Freshly populated chunks are marked for rendering, unless a Chunky pre-generation run is in progress. Then TAERRA leaves them alone rather than chasing thousands of chunks a second, and when Chunky stops it offers staff a full render in chat.'
    }
];

/* ---- Writing less -------------------------------------------------------- */

export const writing: Readout[] = [
    {label: 'Smaller before deflate', value: '4×'},
    {label: 'Hash, doubling as ETag', value: '64-bit'},
    {label: 'Update coalescing', value: '500 ms'},
    {label: 'Tiles before bulk', value: '256'}
];

export const writes: Part[] = [
    {
        name: 'Indexed PNG',
        kind: 'Hand-rolled',
        note: 'A flat-shaded tile rarely has more than a few hundred colours. The encoder builds its palette on the fly, writes transparency only when it is needed and deflates 8-bit scanlines: a quarter of the raw data before compression even starts. Past 256 colours, which cloud cover can push a tile over, the same encoder writes truecolour instead.'
    },
    {
        name: 'Content hash',
        kind: 'FNV-1a',
        note: 'Every encoded tile is hashed, and the hash is its ETag. When a re-render matches the file on disk, which happens constantly, nothing is written and no client is told. Only the file’s modified time moves.'
    },
    {
        name: 'Mark and sweep',
        kind: 'The filesystem',
        note: 'That modified time is the garbage collector. After a full render, any tile older than the render’s start was not produced by it, belongs to terrain that no longer exists, and is deleted. No manifest to keep. If any region could not be read, the sweep is skipped.'
    },
    {
        name: 'Files or a database',
        kind: 'MariaDB, MySQL',
        note: 'Tiles are files by default, and can live in a database where disk space is the limit. Switching opens the new storage first, and only if that works does every tile move over in the background, while the map stays complete.'
    },
    {
        name: 'Client updates',
        kind: 'Coalesced',
        note: 'Changed tiles are announced every 500 ms. Past 256 at once a single bulk refresh goes instead, at most every 5 s per world, and the client cache-busts only what changed.'
    }
];

/* ---- Pick buffers -------------------------------------------------------- */

export const parity =
    'One number per pixel is enough. Screen x narrows u − v down to two neighbouring candidates; screen y ties u + v to the height. Recording the depth u + v settles both, because it always shares its parity with u − v, and the two candidates differ in theirs.';

export const planes: Part[] = [
    {
        name: 'Depth plane',
        kind: 'u + v',
        note: 'Recovers the block under every pixel from a single number.'
    },
    {
        name: 'Height plane',
        kind: 'Kept anyway',
        note: 'A wall pixel could belong to either of two levels, and teleporting someone into the wrong one is worse than a few extra bytes.'
    },
    {
        name: 'Storage',
        kind: 'Predicted, planar',
        note: 'Each depth is stored as its difference from the cell above, each height as its difference from the cell to its left, in one byte per value when the tile’s range allows and two when it does not. In isometric the depth is stored net of twice the height, which leaves little more than the screen row. Empty cells go in a bitmask instead of a sentinel, isometric buffers are half resolution, and the result is deflated to about a quarter of the tile it belongs to. Buffers in the old format are rewritten the first time they are read.'
    },
    {
        name: 'Decoding',
        kind: 'Native',
        note: 'The browser inflates them with DecompressionStream, with no JavaScript inflate library. They drive the block tooltip, the coordinate readout and click-to-teleport, and the mod reads the very same buffers.'
    }
];

/* ---- Fog of war ---------------------------------------------------------- */

export const discovery: string[] = [
    'A region is a set of chunks drawn from a chunk selection, in the browser or in the mod, with a name, a colour and one of three fogs: none, a veil the ground shows through, or full cover. Twice a second the server checks which region each online player is standing in. The first visit is a discovery: it is written to that player’s file, plays the advancement chime, shows a toast in the mod or a line in chat, and from then on the region is clear for them on every device they are logged in on.',
    'Resetting a region moves its reset time forward, and a discovery only counts if it is newer than that. Every earlier discovery is retired at once, without opening a single player file.'
];

export const fogParts: Part[] = [
    {
        name: 'Hidden',
        kind: 'Stone, not terrain',
        note: 'A hidden chunk is never drawn into the base tile. It is replaced by flat stone at the median of its real surface heights, blended between neighbouring chunks, under full cover. The cloud bank follows the lie of the land, and a viewer without the discovery receives nothing of what is underneath.'
    },
    {
        name: 'Veiled',
        kind: 'Thinner cloud',
        note: 'A veiled region is rendered as it is, under thinner, broken cloud with a grey wash, so a viewer can tell something is there before they have been.'
    },
    {
        name: 'The cloud',
        kind: '4 octaves, 6 steps',
        note: 'The cover sits 32 blocks above the ground and fades in over 16 blocks, so tall builds rise through it. Its body is four octaves of value noise quantised to six opacity steps and two tones, lit from the sun’s side and casting a shadow, which keeps it pixel art rather than a blur. Around it, separate clouds at y = 192 drift out over open ground and cast shadows of their own.'
    },
    {
        name: 'Spill',
        kind: '8–60 blocks',
        note: 'Cloud does not stop at a chunk border. It spills out along noise-driven lobes, with the distance field itself warped by up to 40 blocks, then fades over another 32 to 60 and ends within eight chunks. Spill lies over open ground, so it lives in an overlay of its own.'
    },
    {
        name: 'Difference layers',
        kind: 'Per region',
        note: 'The base tile carries the fog everyone sees. For each fogged region on a tile, a render without that region’s fog is compared with it, and only the pixels that differ are stored, with a reserved value for pixels that turn transparent and a pick buffer masked to the same pixels. A veil needs no second render at all: the renderer keeps an unveiled copy before applying the cloud.'
    },
    {
        name: 'Served per viewer',
        kind: 'One header',
        note: 'A tile response lists the layers stored for it in a header, and its ETag carries a hash of that list. The client fetches the difference layers of regions it has discovered and the spill of those it has not, and composes them on a canvas; the mod does the same. An undiscovered region’s layer answers 404, and a viewer who has discovered everything on a tile gets one precomposed clear tile instead of the pieces.'
    },
    {
        name: 'Variants, not re-reads',
        kind: 'Column cache',
        note: 'The cache keeps several variants of each chunk, plain, fogged, sky only and one per neighbouring region’s spill, all derived from one sample instead of read again. When an edit moves the median ground under a cloud, the chunks whose fog depends on it are redrawn.'
    }
];

/* ---- The frontend -------------------------------------------------------- */

export const features: Part[] = [
    {
        name: 'The URL is the state',
        kind: 'Shareable',
        note: 'World, position, zoom, view, rotation, panels, colour style, language and layers all live in the fragment, rewritten in place and debounced, so the back button is never flooded. Paste a link in Discord and the other person sees exactly what you see.'
    },
    {
        name: 'Context menu',
        kind: 'Keyboard too',
        note: 'Copy the coordinates or a link, centre the map, teleport, navigate there in game or drop a waypoint. In isometric the coordinates are exact, height included. Arrow keys move through it and Escape closes it.'
    },
    {
        name: 'Grey style',
        kind: 'One key',
        note: 'A second colour style maps brightness onto the interface’s stone palette so markers stand out. It is an SVG filter: one set of tiles on the server, two looks in the browser, nothing rendered twice.'
    },
    {
        name: 'Live, when it changed',
        kind: 'One socket',
        note: 'One WebSocket per tab carries player positions, sampled once a second and sent only when something changed, plus tile updates, marker changes, render progress, the time and weather, and discoveries. An empty server at night sends nothing, and a client that stops reading loses updates rather than growing the server’s buffers.'
    },
    {
        name: 'Markers and layers',
        kind: 'Marker API',
        note: 'WorldGuard regions, Towny towns, GriefPrevention claims, PlotSquared plots, vanilla and ChunkyBorder borders, spawn points, loaded chunks by load level, and waypoints, areas and lines in named groups: each a layer a viewer can switch, remembered per player in the browser and the mod alike. Other plugins and mods add their own through a public API, published to Maven Central with every Modrinth release, drawn on the ground they belong to. A layer can stay hidden until a viewer has zoomed in far enough, and markers from dynmap can be imported as waypoint groups.'
    },
    {
        name: 'Drawn on the map',
        kind: 'Areas and lines',
        note: 'Waypoints, areas and lines in named groups and colours, each with an optional description. Areas are traced from selected chunks or clicked point by point, and lines run straight or smooth.'
    },
    {
        name: 'Icons',
        kind: '8 × 8 pixels',
        note: 'Every waypoint is a badge in its colour with an icon on it: one of 39 built in, one staff uploaded or drew pixel by pixel in the browser or the mod, or one another plugin or mod brought along.'
    },
    {
        name: 'Markers of your own',
        kind: 'Up to 100',
        note: 'Every logged-in player can keep up to a hundred waypoints, areas and lines only they see, drawn as gems, unless given an icon, and dashed lines, so they never pass for the server’s. A list sorts, filters and exports them to JSON, and a Last Death waypoint marks where they last died.'
    },
    {
        name: 'Search',
        kind: 'Press /',
        note: 'Players, markers, worlds and coordinates across every world, decimals included, and the map jumps there.'
    },
    {
        name: 'Chunk selection',
        kind: 'Render or fog',
        note: 'Select chunks to render them again, or draw them into a region with a name, a colour and a fog, its outline traced from the chunks, holes included.'
    },
    {
        name: 'Time and weather',
        kind: 'Per world',
        note: 'Each world shows its time of day, its day count and whether it is raining or thundering, pushed over the socket when any of it changes.'
    },
    {
        name: 'Self-hosted',
        kind: 'EN / DE',
        note: 'Fonts, icons and player heads are all served by TAERRA itself, and the interface speaks English and German.'
    }
];

export const players =
    'Player markers show the player’s face in the colour of their in-game locator bar, and following someone keeps them centred, even across a world switch. Heads are fetched by the server, only from textures.minecraft.net, then cropped, cached and served locally, so looking at the map never leaks a viewer’s address to Mojang or anyone else.';

export const privacy: Rule[] = [
    {
        name: 'Hidden',
        rule: 'Invisible or vanished players and anyone with taerra.hide do not appear at all, and neither does anyone inside fog the viewer has not lifted.'
    },
    {
        name: 'Anonymous',
        rule: 'Players who turned off server listings in their client appear as a grey dot: no name, no head, and an id hashed from a salt drawn at server start and their last login, so it changes every time they join and cannot be followed from one session to the next.'
    },
    {
        name: 'Listed, not placed',
        rule: 'A world can keep its players private: everyone sees who is in it, but only viewers with taerra.players.<world> see where. Players in spectator mode are listed too, without their world or position.'
    },
    {
        name: 'Staff',
        rule: 'Staff with taerra.see.hidden-players see hidden and anonymous players, clearly marked as hidden, and taerra.see.fog sees through every region and the players in it.'
    }
];

/* ---- Access -------------------------------------------------------------- */

export const login: Rule[] = [
    {
        name: 'A code or a link',
        rule: 'The map’s login menu shows a six-character code, and /taerra login <code> in game logs that browser in by itself. /taerra login on its own answers with a clickable link instead, carrying a one-time code of 32 random bytes. Either is valid for five minutes and usable once, so one that leaks after use is worthless.'
    },
    {
        name: 'Carried in the fragment',
        rule: 'The code rides after the #, which browsers never send in a request or a Referer. The page strips it from the address bar before doing anything else, so it stays out of the history too, and then posts it to the server.'
    },
    {
        name: 'A thirty-day session',
        rule: 'The code is exchanged for a session cookie, good for 30 days unless the server sets another length, down to the closing of the browser: HttpOnly, SameSite=Strict, and Secure over HTTPS, including behind a reverse proxy.'
    },
    {
        name: 'A phone by QR code',
        rule: 'A browser that is logged in shows a QR code that logs in a phone. After five wrong codes in a minute, a player’s next tries are refused until that minute is up, so a short code cannot be guessed.'
    },
    {
        name: 'Told in game',
        rule: 'The player is told a browser has just logged in as them. Other open tabs hear about it over a BroadcastChannel and never need a reload.'
    },
    {
        name: 'Hashes only',
        rule: 'Only SHA-256 hashes of codes and tokens are stored, so a copy of the sessions file logs nobody in. The login goes to the command’s sender, not its executor, so it cannot be minted on someone else’s behalf. /taerra logout ends a player’s sessions, staff can end anyone’s, and a banned player’s sessions end on their own.'
    },
    {
        name: 'Every device listed',
        rule: '/taerra devices, the map’s account menu and the mod list every browser that is logged in, up to ten per player, and log out any one of them.'
    },
    {
        name: 'No link for the mod',
        rule: 'A connected client is already authenticated, so the mod needs no login. On join the server sends it a session over a custom channel. That session lives in memory only, is never written to disk, and ends the moment the player leaves.'
    }
];

export const grants: string[] = [
    'The server cannot say what an offline player may do, and people browse the map offline all the time. So while a player with a web session is online, TAERRA checks the handful of permissions the map cares about once a second and keeps the result beside the session. Offline, their browser goes by that snapshot.',
    'With LuckPerms installed the snapshot keeps up while they are offline too. A rank change for someone who is not online, including one synced from another server, is picked up from LuckPerms’ own events, collected for a second and loaded in one batch. Without it, an operator who is de-opped while offline still loses everything on the map that only operators get.',
    'When a snapshot changes, every open connection that player has is re-checked at once. Remove a staff rank and within about a second their open tab loses the private worlds and layers, without a reload.',
    'Every world-specific endpoint, from tiles, fog layers and pick buffers to markers, players and avatars, passes the same check, and a private world answers exactly like one that does not exist: a plain 404.'
];

export const actions = [
    {action: 'Browse public worlds and layers', needs: 'Nothing', detail: 'No login needed'},
    {action: 'See a private world', needs: 'taerra.world.<ns>.<world>', detail: 'e.g. minecraft.the_end'},
    {
        action: 'See where its players are',
        needs: 'taerra.players.<ns>.<world>',
        detail: 'In a world with private players'
    },
    {action: 'See a private layer', needs: 'taerra.layer.<layer>', detail: 'e.g. worldguard'},
    {action: 'See hidden players', needs: 'taerra.see.hidden-players', detail: 'Anonymous ones too, marked'},
    {action: 'See through fog', needs: 'taerra.see.fog', detail: 'Every region, and who is in it'},
    {action: 'Teleport from the map', needs: 'taerra.teleport', detail: 'Online, onto the exact block shown'},
    {action: 'Keep personal markers', needs: 'taerra.waypoint.personal', detail: 'Everyone, by default'},
    {action: 'Edit markers', needs: 'taerra.waypoint.edit', detail: 'Works while offline'},
    {
        action: 'Private marker groups',
        needs: 'taerra.waypoint.private-groups',
        detail: 'Private before the first marker'
    },
    {action: 'Draw and fog regions', needs: 'taerra.region.edit', detail: 'Resetting discoveries: region.reset'},
    {action: 'Render chunks again', needs: 'taerra.render.area', detail: 'A whole world: render.world'},
    {action: 'Change settings', needs: 'taerra.config', detail: 'Live, for everyone at once'}
];

export const writesFromWeb: Part[] = [
    {
        name: 'Teleports',
        kind: 'Checked live',
        note: 'The snapshot only decides whether the button shows. The permission is checked again on the main thread, the target must lie inside the border, the chunk loads asynchronously, and the height comes from the pick buffer, so you land on the roof you clicked.'
    },
    {
        name: 'Waypoints',
        kind: 'From a phone',
        note: 'The sixteen dye colours in creative-inventory order, a hue and shade picker and a hex field. Move one by picking it up and clicking its new spot, or put it in a group that becomes its own layer. Editing goes by the permission snapshot, so it works from a phone while offline.'
    },
    {
        name: 'Every write',
        kind: 'Same origin',
        note: 'Guarded by Fetch Metadata. A browser too old to send it must carry an Origin that matches the host, the proxy’s forwarded host or the public URL, and the WebSocket handshake is checked the same way. Editing or deleting a waypoint needs sight of the group it is in, so a private group cannot be touched blind. Names are normalised and limited to 32 letters, digits and common punctuation, and nothing can be placed outside the border, so no request can make the server load or generate a chunk it should not.'
    }
];

export const noPanel: string[] = [
    'Every setting can be changed in game through /taerra config, with tab completion, or on a settings page in the web map and the mod, for players with taerra.config. It is not a second login surface: it sits behind the same Minecraft identity and permission snapshot as everything else and writes the same config file the command does. Changes, from enabling a world to limiting the rendered area, apply at once and without a restart.',
    'Each field carries its own revision. Two people editing at the same time only collide when they touch the same field, and then the second save comes back as a conflict instead of overwriting the first. The page shows who else has it open and who last changed what.',
    'Full renders start from the map or with /taerra render. The same command also exports a world as one PNG per view and rotation, stitched from the tiles on disk and streamed a row of tiles at a time, so even a whole world never has to fit in memory.'
];

/* ---- Platforms ----------------------------------------------------------- */

export const platformLines: Readout[] = [
    {label: 'Core, lines of Java', value: '~30.7k'},
    {label: 'Public API', value: '~2.2k'},
    {label: 'Paper shell', value: '~1.6k'},
    {label: 'Fabric shell', value: '~1.4k'}
];

export const platformCore: string[] = [
    'As a plugin, TAERRA had Bukkit types running all through it. Moving it to Fabric meant deciding what a map really needs from the server around it, and the list is short: a main thread to run something on, a chunk to load, a permission to check, a player to teleport, a message to send. Those calls form one interface, and each side implements it.',
    'Everything else is the core, written against Minecraft’s own classes: the sampler, both renderers, the queue, storage, fog, sessions, the web server and every command. There is no Fabric edition of the renderer to fall behind, because there is only one renderer.'
];

export const setups = [
    {
        measure: 'Runs as',
        paper: 'A plugin',
        fabric: 'A mod',
        singleplayer: 'The same mod, on the server inside the game'
    },
    {
        measure: 'Worlds on the map',
        paper: 'Those staff enable',
        fabric: 'Those staff enable',
        singleplayer: 'Every dimension'
    },
    {measure: 'Changes drawn', paper: 'Every 15 min', fabric: 'Every 15 min', singleplayer: 'Every 30 s'},
    {
        measure: 'Render threads',
        paper: 'Half the cores',
        fabric: 'Half the cores',
        singleplayer: 'A quarter of the cores'
    },
    {
        measure: 'Hears a change from',
        paper: 'Bukkit events',
        fabric: 'A mixin',
        singleplayer: 'A mixin'
    },
    {
        measure: 'Permissions from',
        paper: 'Any permissions plugin',
        fabric: 'LuckPerms, or Fabric’s permission API',
        singleplayer: 'Yours, but teleporting and seeing through fog need cheats'
    },
    {
        measure: 'Open to',
        paper: 'Everyone with a browser',
        fabric: 'Everyone with a browser',
        singleplayer: 'This computer'
    }
];

export const mixin: Snippet = {
    caption: 'Java / Every block change on Fabric',
    code: `@Inject(method = "setBlockState", at = @At("RETURN"))
private void taerra$changed(BlockPos position, BlockState state, int flags,
    CallbackInfoReturnable<BlockState> result) {
  BlockState before = result.getReturnValue();
  if (before != null && this.level instanceof ServerLevel server) {
    TaerraFabric.blockChanged(server, position, before, state);
  }
}`
};

export const shells: Part[] = [
    {
        name: 'Block changes',
        kind: 'Events or a mixin',
        note: 'Paper announces changes as events, and TAERRA listens to 27 kinds of them, from a placed block to a soaked sponge. Commands such as /fill and /clone are not among them, so those are wrapped. On Fabric one mixin where a chunk sets a block hears them all, whatever made the change, and collects them until the tick ends.'
    },
    {
        name: 'Ticks',
        kind: 'A clock of its own',
        note: 'Fabric has no scheduler to borrow, so TAERRA brings a small one, driven from the server’s tick loop. It hooks in above the point where a paused game stops, so in singleplayer the map keeps updating behind the pause menu.'
    },
    {
        name: 'Libraries',
        kind: 'Fetched or bundled',
        note: 'Paper downloads the libraries a plugin asks for on its first start. The mod carries them inside its own jar.'
    },
    {
        name: 'Integrations',
        kind: 'Shared where they can be',
        note: 'World borders, Chunky, WorldEdit and LuckPerms go through the same code on both. The layers for WorldGuard, Towny, GriefPrevention and PlotSquared are for Paper only.'
    },
    {
        name: 'One API',
        kind: 'Plain Java',
        note: 'The API names no type from Bukkit or Fabric: a world is its key, a player a UUID, a place three numbers. The same code adds layers, markers and icons on all three setups, and hears about discoveries, waypoints, logins and teleports, and can cancel a teleport.'
    },
    {
        name: 'Blocks from other mods',
        kind: 'A stand-in',
        note: 'The generated data only knows vanilla blocks. Any other is drawn as a cube in the colour the game gives it on a paper map, which keeps holes out of the terrain but is not support yet.'
    }
];

export const singleplayer: Rule[] = [
    {
        name: 'Nothing to set up',
        rule: 'The first time a world is opened, every dimension goes on the map and a first render of everything explored so far is planned. The plan is written down, so quitting halfway does not lose it.'
    },
    {
        name: 'Only this computer',
        rule: 'The web server listens on 127.0.0.1. A website open in the same browser could still try to reach it, so a request must name the machine by its address or as localhost, and may not come from another origin. A domain pointed at localhost gets nothing either.'
    },
    {
        name: 'A downloaded world stays contained',
        rule: 'Settings live in the world’s folder, and people share worlds. Four settings could reach beyond the computer: the bind address, the public address, the storage type and the database host. They count only if they were set in this Minecraft installation, which keeps a record outside the world, and are reset otherwise.'
    },
    {
        name: 'A port that is taken',
        rule: 'When port 8100 is in use, TAERRA tries the nine after it and then lets the system pick a free one. The mod is told which, and /taerra login links to it.'
    }
];

/* ---- In game ------------------------------------------------------------- */

export const explored =
    'Client-side map mods only show what the player has explored, chunk by chunk, as they walk past it. On a server with years of history that is a small fraction of the world, and it is out of date the moment someone else builds. The server already knows the whole world and keeps it current, so the client should not have to rediscover it.';

export const inGame: Part[] = [
    {
        name: 'Minimap',
        kind: 'HUD',
        note: 'Sized, zoomed and placed on either side, north-up or turning with the player, with the info lines a player picks below it, from coordinates and biome to light level and FPS. Markers beyond its edge stick to the rim or point the way to walk. Status effects move down out of its way, and it steps aside for the debug screen.'
    },
    {
        name: 'World map',
        kind: 'Full screen',
        note: 'Both views and all four rotations, layers, the player list with follow, search, chunk selection, regions, the settings page, render progress, and a right-click menu to navigate, copy coordinates or a link, teleport, or drop a waypoint. Pans glide and zooms ease, and every action has a rebindable key.'
    },
    {
        name: 'Waypoints in the world',
        kind: 'Labels',
        note: 'Each waypoint stands where it is, with its icon, its name and its distance. Past ten blocks it holds a constant size on screen, out to the render distance. A key sets one where the player stands, and their own list filters, sorts, exports and imports them.'
    },
    {
        name: 'Navigation',
        kind: 'Beam and arrow',
        note: 'To a waypoint, a player or any spot, started in game or from the web map while playing: a beacon beam where it is, and an arrow with the distance at the top of the screen, through the Nether too. The target is saved with the player, so it survives a relog.'
    }
];

export const client: Part[] = [
    {
        name: 'Handshake',
        kind: 'taerra:web',
        note: 'On join the server sends the map’s address and a session over a custom channel. No link in chat, no setup. The message carries a protocol number, and a mod and a server that disagree say which side needs the update instead of misreading each other.'
    },
    {
        name: 'Tiles',
        kind: 'ETag, LRU',
        note: 'The same indexed PNGs, revalidated with If-None-Match, so an unchanged tile costs a 304. Uploaded as textures sampled nearest-neighbour, so the pixel art stays sharp at every GUI scale. Until a tile arrives, the closest loaded ancestor up to four levels up stands in for it, and zooming in stops where the tiles run out of pixels.'
    },
    {
        name: 'Updates',
        kind: 'Same socket',
        note: 'The WebSocket the browser listens to keeps the in-game map current. Player positions arrive once a second and glide between updates; a jump of more than 32 blocks snaps instead.'
    },
    {
        name: 'Heights',
        kind: 'Pick buffers',
        note: 'The cursor readout, waypoint placement and teleport targets come from the same buffers the browser decodes. In isometric, each point of an area or region outline takes its height from the chunks around it, each chunk reduced to the median of sixteen samples, so the outline drapes over the hills beneath it.'
    },
    {
        name: 'Markers',
        kind: 'Rasterised',
        note: 'Regions, borders and paths are drawn into 256 px overlay tiles off the render thread, four at a time and nearest the centre first, then cached like map tiles. In isometric a region stands up as walls from its ground outline.'
    },
    {
        name: 'Same rules',
        kind: 'Permissions',
        note: 'Every request is an ordinary API call under the player’s own permissions. A private world stays private in game too, and the mod can do nothing the browser could not.'
    }
];

/* ---- Colours ------------------------------------------------------------- */

export const colourCounts: Readout[] = [
    {label: 'Blocks in the data', value: '1,311'},
    {label: 'Side unlike the top', value: '574'},
    {label: 'Voxel grid per model', value: '16³'},
    {label: 'Shape threshold', value: '0.25'}
];

export const compositing =
    'For every block the tool resolves the blockstate to a canonical variant, flattens the model’s parent chain, resolves its texture references and composites the outward faces in element order, which is what puts the green fringe on top of a grass block’s dirt side.';

export const colours: Part[] = [
    {
        name: 'Picked, not averaged',
        kind: 'OKLab mean shift',
        note: 'Pixels are clustered in OKLab and the dominant cluster wins, so outlines, highlights and stray pixels cannot drag a colour toward mud.'
    },
    {
        name: 'Top and side',
        kind: '574 of 1,311',
        note: 'Kept apart. Derive the side by darkening the top and a grass block renders as green dirt.'
    },
    {
        name: 'Shapes, measured',
        kind: 'Flood fill',
        note: 'Each model is voxelised with the union of its rotated placements, and a sheet thinner than one unit counts only if it encloses a volume. Mature wheat stays thin, a hopper is full, and powder snow comes out solid. A short override list covers what the models cannot say: fluids, chests, shulker boxes, decorated pots and conduits count as full, banners and heads as thin. The line itself, 0.25, is exactly a wall post, so walls count and fence posts, at 0.0625, do not.'
    },
    {
        name: 'Panels as walls',
        kind: 'Forced full',
        note: 'Doors, trapdoors, panes and fences count as full, so a glass facade does not render as a hole into the building behind it.'
    },
    {
        name: 'Tints',
        kind: 'Baked or flagged',
        note: 'Constant tints are baked in. Only biome-dependent faces keep a flag, resolved per biome at runtime, the swamp’s grass noise included, then averaged over five by five blocks, so grass, leaves and water fade across a biome border instead of changing in a hard line.'
    },
    {
        name: 'Biome colormaps',
        kind: '6 coefficients',
        note: 'The grass, foliage and dry-foliage gradients live in the client jar, which the server does not ship. Each is smooth, so the tool fits a quadratic surface per channel instead of bundling the image. It reproduces the original to within three levels of 255, and TAERRA rebuilds the tables at startup and hands them to the game, so custom biomes are tinted correctly too.'
    },
    {
        name: 'Fail loudly',
        kind: 'Magenta',
        note: 'A vanilla block missing from the data renders as a magenta cube, and at startup the data is cross-checked against the running server.'
    }
];

/* ---- The log ------------------------------------------------------------- */

export const dropped: Rule[] = [
    {
        name: 'Caching shadows across a batch',
        rule: 'A column on the edge of two tiles saves exactly one ray, and the hash map cost as much as the rays it saved. Removed.'
    },
    {
        name: 'Throwing memory at re-reads',
        rule: 'A full render once sampled each chunk about 2.5 times: 188k samples for 74.5k chunks. A cache four times larger helped by 6%, a Hilbert curve instead of Z-order by 2%. The fix was scheduling: isometric following the top-down frontier.'
    },
    {
        name: 'Rendering on request',
        rule: 'The first version built missing isometric tiles on the HTTP thread under a per-world lock, and the first visitor to a new area paid for all of it. It moved to the queue, and later on-demand rendering was dropped altogether.'
    },
    {
        name: 'Two samplers for two views',
        rule: 'Separate data paths read every chunk twice and resolved colours differently. One run representation made renders faster and made both views the same map.'
    }
];

export const pending: Part[] = [
    {
        name: 'Walls in shadow',
        kind: 'Top-down',
        note: 'Shadows are decided per column from its top, so a wall in shadow still shows a lit side band.'
    },
    {
        name: 'Water depth',
        kind: 'To the bed',
        note: 'Measured to the bed, not through the water: a ledge halfway down a lake reads as open water to the bottom.'
    },
    {
        name: 'Night',
        kind: 'Block light',
        note: 'Torches, lava and glowstone already glow, but light nothing around them. Casting their light waits for a night mode.'
    }
];

/* ---- Stack --------------------------------------------------------------- */

export const stack = [
    {
        layer: 'Core',
        built: 'Java 25 against plain Minecraft 26.4.1, whose own classes read the NBT and region files; fastutil primitive collections, Caffeine for the tile and chunk caches, Jackson; SADU and the MariaDB driver for tiles in a database'
    },
    {
        layer: 'Plugin',
        built: 'Paper 26.4.1 with paperweight userdev; libraries fetched by Paper’s own loader'
    },
    {
        layer: 'Web',
        built: 'Javalin 7 on embedded Jetty and WebSockets; content-hash ETags even for bundled files, since every file in a jar shares one timestamp'
    },
    {
        layer: 'Frontend',
        built: 'Leaflet with CRS.Simple, plain ES modules and no build step; BroadcastChannel, DecompressionStream, OffscreenCanvas and the Popover API'
    },
    {
        layer: 'Mod',
        built: 'Fabric with Loom and Fabric API; the JDK’s own HTTP and WebSocket client, so the mod adds no networking library; Mod Menu optional, for the settings screen'
    },
    {
        layer: 'Tooling',
        built: 'Python and NumPy for the block data and colormaps; Python and headless Chrome for the branding images, rendered from real tiles; JUnit for the geometry, sampling, projection, overlay, pick-buffer, fog, region and settings logic; Testcontainers for the tile store, against real MariaDB and MySQL'
    },
    {
        layer: 'Integrations',
        built: 'WorldGuard, Towny, GriefPrevention and PlotSquared as layers; vanilla and ChunkyBorder borders; Chunky pre-generation; WorldEdit edits and LuckPerms rank changes as they happen; vanished players; marker import from dynmap; and a public API on Maven Central for plugins and mods'
    }
];
