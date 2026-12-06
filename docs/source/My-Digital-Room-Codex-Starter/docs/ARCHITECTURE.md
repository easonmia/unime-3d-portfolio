# Architecture contract

## Layers
1. **App shell**: Router, layout, accessible global navigation; persists room Canvas when opening overlay routes if supported by design.
2. **Scene**: React Three Fiber meshes, transforms, lights, camera, hit targets. Never owns long HTML copy, form submission logic or route content.
3. **Interaction adapter**: maps pointer/touch/keyboard activations of registered 3D objects to a **typed and allowlisted** action dispatcher.
4. **UI layer**: HTML/React project, resume, library, quote, environment and hobby panels/pages; can operate without WebGL.
5. **Data & config**: projects, library items, hotspot/action definitions, camera presets, object transforms, environment presets, shared tokens.

## Suggested application layout after scaffolding
```
src/
  app/{App.tsx,AppShell.tsx,router.tsx}
  scene/
    RoomCanvas.tsx
    RoomScene.tsx
    camera/{CameraController.tsx}
    lighting/{SceneLighting.tsx}
    objects/{Desk.tsx,Bookshelf.tsx,ProjectWall.tsx,GymArea.tsx,Window.tsx,UniCat.tsx}
    config/{sceneConfig.ts,objectRegistry.ts,cameraPresets.ts,environmentPresets.ts}
    interaction/{HotspotMesh.tsx}
  features/{projects,library,resume,pricing,developer,hobbies,environment}/
  components/{ui,layout,navigation}/
  actions/{dispatchHotspotAction.ts}
  state/{sceneStore.ts,environmentStore.ts}
  data/{hotspots.ts,projects.ts,library.ts}
  styles/{tokens,_theme.scss,global.scss}
  types/
  hooks/
  utils/
```
This is a suggested direction, not an instruction to create every file in Milestone 01.

## State ownership
- **URL/router:** active shareable content (projects, slug, resume, library, about, contact). Route URLs should work directly and on refresh.
- **Scene state:** camera mode, focused 3D ID, temporary hover label; no second copy of selected route.
- **Environment state:** time preset, weather visual preset, auto/manual, animations.
- **Local component state:** form inputs, dropdown open, transient panel UI when not route-owned.
- **Content:** typed data files, never hardcoded in geometry or new model textures.

## Camera behavior
- Controlled default panoramic framing; focus, overview reset, restricted inspect; no unrestricted first person in Phase 1.
- Camera keyframes/presets in config, not inside each mesh.
- Animation can be interrupted/replaced when a new target is selected.
- Honor prefers-reduced-motion by skipping or minimizing transition.

## Failure isolation
- Missing GLB → explicit primitive placeholder with identical interaction ID.
- WebGL failure → HTML home/portfolio navigation remains functional.
- External GitHub link unavailable → safe link with graceful informative UI; no bogus data.
- Contact/pricing backend absent → display disabled/demo state, never success toast.

## Future extensibility
- Domain layer APIs for projects/library and independent feature routes.
- No need to import 3D code from feature components.
- Normalize asset transforms so GLB swaps affect at most scene objects/config.
- Avoid premature generic plugin frameworks. Prefer simple typed registries.
