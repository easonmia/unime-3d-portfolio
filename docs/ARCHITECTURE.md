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
- **Environment state:** continuous time-of-day value, independent weather parameters, auto/manual mode and current transition targets. Preset names are shortcuts into continuous state, not separate room assets.
- **Local component state:** form inputs, dropdown open, transient panel UI when not route-owned.
- **Content:** typed data files, never hardcoded in geometry or new model textures.

## Camera behavior
Follow `SCENE_SPATIAL_CONTINUITY.md`: zoom/focus must preserve unselected furniture transforms and all desk props; solve gallery occlusion through reviewed geometry/layout, never by deleting monitors.
- User-approved revision (2026-10-25): full horizontal 360-degree orbit, closer zoom and truck/pan; object-specific focus and overview reset. Keep finite distance/polar limits. This is orbit inspection, not first-person collision navigation.
- In WebGL, activation first approaches the actual object with an HTML heading; shelf books then pull out and open their covers. Content routes remain secondary actions. No immediate full-screen modal in the 3D inspection path; ordinary HTML mode retains accessible dialogs.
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

## Environment continuity
- Keep outdoor geometry, landmark positions, model identity and camera state unchanged across weather/time updates. Do not replace the exterior with independently generated alternate landscape pictures.
- Interpolate lighting, sky, wetness, cloud/fog/rain parameters and HTML theme coherently. Rapid input retargets from the currently displayed state instead of queuing transitions.
- Manual time scrubbing overrides the automatic clock until the user restores it; weather and orbit controls remain independent. Handle day wrap continuously.
- Follow the user's full continuity contract in `docs/ENVIRONMENT_CONTINUITY.md`; existing mood images are aesthetic references, not production environment frames.
