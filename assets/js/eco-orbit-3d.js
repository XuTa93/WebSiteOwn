/**
 * DFS Smart Factory 3D Orbital Track Engine (8 Core Solutions)
 * - Renders a smooth supersampled multi-layer 3D Teal orbital track with alpha-feathered
 *   silhouette rails, continuous tapered light sweep & 8 glowing 8C anchor pads
 *   over the full-bleed ambient solution video stage
 * - Syncs whole-stage 2.5D parallax (+/-2 deg tilt, pixel-aligned at rest)
 * - Supports responsive Mobile 3D overlay & automatic geometricPrecision SVG fallback
 */
(function () {
  'use strict';

  var RX = 8.4;
  var RZ = 5.2;
  var RING_TUBE = 0.16;
  var PAD_Y = 0.14;
  var FOV_DEG = 34;
  var PITCH_DEG = 32;
  var TARGET_Y = 0.08;
  var TARGET_Z = 0.15;

  // Ordered offsets around the 8-slot 3D ring: 0 is front-center (90 deg), +/-4 meet at back-center (-90 deg === 270 deg)
  // Front-arc flow runs left-to-right (156 -> 90 -> 24 deg) as active index increments 01 -> 08 -> 01
  var SLOT_OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  var SLOT_ANGLES = [-90, -48, -4, 42, 90, 138, 184, 228, 270];

  function angleForOffset(off) {
    if (off <= -4) return -90;
    if (off >= 4) return 270;
    for (var i = 0; i < SLOT_OFFSETS.length - 1; i++) {
      var a = SLOT_OFFSETS[i];
      var b = SLOT_OFFSETS[i + 1];
      if (off >= a && off <= b) {
        var t = (off - a) / (b - a);
        return SLOT_ANGLES[i] + (SLOT_ANGLES[i + 1] - SLOT_ANGLES[i]) * t;
      }
    }
    return 90;
  }

  function computeCameraParams(w, h, isMobile) {
    var safeW = Math.max(280, w || 1280);
    var safeH = Math.max(180, h || 680);
    var aspect = safeW / safeH;
    var fovRad = (FOV_DEG * Math.PI) / 180;
    var tanHalfV = Math.tan(fovRad / 2);
    var effAspect = Math.min(aspect, 2.25);
    var dist = isMobile
      ? Math.max(19.5, (RX + 1.5) / (0.76 * tanHalfV * Math.max(0.95, effAspect)))
      : Math.max(15.6, RX / (0.75 * tanHalfV * effAspect));
    var pitchRad = (PITCH_DEG * Math.PI) / 180;
    var desiredGap = isMobile ? 24 : Math.round(Math.max(34, Math.min(54, safeH * 0.068)));
    var targetY = isMobile ? -0.15 : TARGET_Y;

    if (!isMobile) {
      var desiredBackNodePy = Math.round(safeH * 0.085) + 76;
      var lo = -4.5;
      var hi = 1.5;
      for (var it = 0; it < 18; it++) {
        var mid = (lo + hi) * 0.5;
        var probeCam = {
          w: safeW,
          h: safeH,
          aspect: aspect,
          fovRad: fovRad,
          tanHalfV: tanHalfV,
          dist: dist,
          camX: 0,
          camY: mid + dist * Math.sin(pitchRad),
          camZ: TARGET_Z + dist * Math.cos(pitchRad),
          targetY: mid
        };
        if (projectPureJS(0, PAD_Y, -RZ, probeCam).py < desiredBackNodePy) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      targetY = (lo + hi) * 0.5;
    }

    var camY = targetY + dist * Math.sin(pitchRad);
    var camZ = TARGET_Z + dist * Math.cos(pitchRad);
    return {
      w: safeW,
      h: safeH,
      aspect: aspect,
      fovRad: fovRad,
      tanHalfV: tanHalfV,
      dist: dist,
      camX: 0,
      camY: camY,
      camZ: camZ,
      targetY: targetY,
      desiredGap: desiredGap
    };
  }

  // Pure JS perspective projection matching Three.js PerspectiveCamera.lookAt(0, cam.targetY, TARGET_Z)
  function projectPureJS(x, y, z, cam) {
    var tgtY = typeof cam.targetY === 'number' ? cam.targetY : TARGET_Y;
    var fx = 0 - cam.camX;
    var fy = tgtY - cam.camY;
    var fz = TARGET_Z - cam.camZ;
    var fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;

    var vzx = -fx, vzy = -fy, vzz = -fz;
    var vxx = vzz, vxy = 0, vxz = -vzx;
    var vxl = Math.hypot(vxx, vxz) || 1;
    vxx /= vxl; vxz /= vxl;
    var vyx = vzy * vxz - vzz * vxy;
    var vyy = vzz * vxx - vzx * vxz;
    var vyz = vzx * vxy - vzy * vxx;

    var dx = x - cam.camX;
    var dy = y - cam.camY;
    var dz = z - cam.camZ;

    var cx = dx * vxx + dy * vxy + dz * vxz;
    var cy = dx * vyx + dy * vyy + dz * vyz;
    var cz = dx * vzx + dy * vzy + dz * vzz;

    var depth = -cz;
    if (depth <= 0.1) depth = 0.1;
    var ndcY = cy / (depth * cam.tanHalfV);
    var ndcX = cx / (depth * cam.tanHalfV * cam.aspect);
    return {
      px: (ndcX * 0.5 + 0.5) * cam.w,
      py: (-ndcY * 0.5 + 0.5) * cam.h,
      ndcZ: depth
    };
  }

  function createRadialShadowCanvas() {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(256, 256, 192, 256, 256, 254);
    g.addColorStop(0.0, 'rgba(1, 30, 38, 0)');
    g.addColorStop(0.36, 'rgba(1, 30, 38, 0.10)');
    g.addColorStop(0.66, 'rgba(1, 30, 38, 0.24)');
    g.addColorStop(0.86, 'rgba(1, 30, 38, 0.08)');
    g.addColorStop(1.0, 'rgba(1, 30, 38, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    return c;
  }

  function drawSoftEllipticalHighlight(ctx, cx, cy, rx, ry, angle, peakAlpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(rx, ry);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0.0, 'rgba(255, 255, 255, ' + peakAlpha + ')');
    g.addColorStop(0.45, 'rgba(255, 255, 255, ' + (peakAlpha * 0.34).toFixed(3) + ')');
    g.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function createStudioEnvTexture(THREE, renderer) {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    var ctx = c.getContext('2d');
    var bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0.0, '#F4FEFF');
    bg.addColorStop(0.18, '#FFFFFF');
    bg.addColorStop(0.34, '#8FF0F8');
    bg.addColorStop(0.52, '#06919E');
    bg.addColorStop(0.72, '#014A53');
    bg.addColorStop(1.0, '#001F25');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);

    drawSoftEllipticalHighlight(ctx, 150, 52, 118, 28, -0.08, 0.85);
    drawSoftEllipticalHighlight(ctx, 380, 60, 102, 24, 0.08, 0.82);

    var tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    var pmrem = new THREE.PMREMGenerator(renderer);
    var envRT = pmrem.fromEquirectangular(tex);
    tex.dispose();
    pmrem.dispose();
    return envRT;
  }

  function createFeatheredStripTexture(THREE) {
    var c = document.createElement('canvas');
    c.width = 16;
    c.height = 128;
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 16, 128);
    for (var y = 0; y < 128; y++) {
      var v = y / 127;
      var a = Math.pow(Math.sin(Math.PI * v), 1.65);
      ctx.fillStyle = 'rgba(255, 255, 255, ' + a.toFixed(4) + ')';
      ctx.fillRect(0, y, 16, 1);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    return tex;
  }

  function createFeatheredEllipseRibbon(THREE, rx, rz, yOffset, halfWidth, segments, colorHex, opacity, blending, stripTex) {
    var positions = new Float32Array((segments + 1) * 2 * 3);
    var uvs = new Float32Array((segments + 1) * 2 * 2);
    var indices = [];

    for (var i = 0; i <= segments; i++) {
      var u = i / segments;
      var a = u * Math.PI * 2;
      var cosA = Math.cos(a);
      var sinA = Math.sin(a);
      var cx = rx * cosA;
      var cz = rz * sinA;

      var rawNx = cosA / rx;
      var rawNz = sinA / rz;
      var nLen = Math.hypot(rawNx, rawNz) || 1;
      var nx = rawNx / nLen;
      var nz = rawNz / nLen;

      var pIdx = i * 6;
      positions[pIdx] = cx - nx * halfWidth;
      positions[pIdx + 1] = yOffset;
      positions[pIdx + 2] = cz - nz * halfWidth;
      positions[pIdx + 3] = cx + nx * halfWidth;
      positions[pIdx + 4] = yOffset;
      positions[pIdx + 5] = cz + nz * halfWidth;

      var uvIdx = i * 4;
      uvs[uvIdx] = u;
      uvs[uvIdx + 1] = 0;
      uvs[uvIdx + 2] = u;
      uvs[uvIdx + 3] = 1;

      if (i < segments) {
        var va = i * 2;
        var vb = va + 1;
        var vc = va + 2;
        var vd = va + 3;
        indices.push(va, vb, vc, vb, vd, vc);
      }
    }

    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);

    var mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      map: stripTex,
      transparent: true,
      opacity: opacity,
      blending: blending || THREE.NormalBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    return new THREE.Mesh(geo, mat);
  }

  function buildEllipseCurve(THREE, rx, rz, yOffset) {
    var pts = [];
    var segments = 240;
    for (var i = 0; i < segments; i++) {
      var a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(rx * Math.cos(a), yOffset, rz * Math.sin(a)));
    }
    return new THREE.CatmullRomCurve3(pts, true);
  }

  function createTaperedRibbon(THREE, segments, colorHex, stripTex) {
    var positions = new Float32Array((segments + 1) * 2 * 3);
    var colors = new Float32Array((segments + 1) * 2 * 3);
    var uvs = new Float32Array((segments + 1) * 2 * 2);
    var indices = [];
    for (var i = 0; i <= segments; i++) {
      var u = i / segments;
      var uvIdx = i * 4;
      uvs[uvIdx] = u;
      uvs[uvIdx + 1] = 0;
      uvs[uvIdx + 2] = u;
      uvs[uvIdx + 3] = 1;
      if (i < segments) {
        var a = i * 2;
        var b = a + 1;
        var c = a + 2;
        var d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);

    var mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      map: stripTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    return {
      mesh: new THREE.Mesh(geo, mat),
      geo: geo,
      segments: segments
    };
  }

  function updateOrbitalProgressSweep(arc, head, halo, progress) {
    var clamped = Math.max(0, Math.min(1, progress || 0));
    var show = clamped > 0.002;
    arc.mesh.visible = show;
    if (head) head.visible = show;
    if (halo) halo.visible = show;
    if (!show) return;

    var pos = arc.geo.attributes.position.array;
    var col = arc.geo.attributes.color.array;
    var segs = arc.segments;
    var startAngle = Math.PI * 0.5;
    var span = clamped * Math.PI * 2;
    var y = PAD_Y + 0.018;

    for (var i = 0; i <= segs; i++) {
      var t = i / segs;
      var a = startAngle - t * span;
      var cosA = Math.cos(a);
      var sinA = Math.sin(a);
      var cx = RX * cosA;
      var cz = RZ * sinA;
      var rawNx = cosA / RX;
      var rawNz = sinA / RZ;
      var nLen = Math.hypot(rawNx, rawNz) || 1;
      var nx = rawNx / nLen;
      var nz = rawNz / nLen;
      var tSqrt = t * Math.sqrt(t);
      var halfW = 0.072 + 0.105 * tSqrt;

      var idx = i * 6;
      pos[idx] = cx - nx * halfW;
      pos[idx + 1] = y;
      pos[idx + 2] = cz - nz * halfW;

      pos[idx + 3] = cx + nx * halfW;
      pos[idx + 4] = y;
      pos[idx + 5] = cz + nz * halfW;

      var glow = 0.24 + 0.76 * (t * t);
      col[idx] = glow;
      col[idx + 1] = glow;
      col[idx + 2] = glow;
      col[idx + 3] = glow;
      col[idx + 4] = glow;
      col[idx + 5] = glow;
    }
    arc.geo.attributes.position.needsUpdate = true;
    arc.geo.attributes.color.needsUpdate = true;

    var headAngle = startAngle - span;
    var hx = RX * Math.cos(headAngle);
    var hz = RZ * Math.sin(headAngle);
    if (head) head.position.set(hx, y + 0.015, hz);
    if (halo) halo.position.set(hx, y + 0.015, hz);
  }

  function init(opts) {
    var stage = opts.stage;
    var mapLayer = opts.mapLayer;
    var parallaxEl = opts.parallaxEl;
    var canvas = opts.canvas;
    var fallbackSvg = opts.fallbackSvg;
    var tourCard = opts.tourCard;
    var heroBeam = opts.heroBeam;
    var items = opts.items || [];
    var getCardEl = opts.getCardEl;
    var prefersReducedMotion = !!opts.prefersReducedMotion;
    var cycleDurationSec = Math.max(2, (opts.cycleDurationMs || 10000) / 1000);
    var onCycleComplete = typeof opts.onCycleComplete === 'function' ? opts.onCycleComplete : null;
    var onInViewChange = typeof opts.onInViewChange === 'function' ? opts.onInViewChange : null;

    var state = {
      mode: 'svg-fallback',
      targetIndex: 0,
      smoothIndex: 0,
      detailMode: false,
      inView: typeof IntersectionObserver !== 'function',
      isMobile: false,
      rafId: null,
      lastTime: 0,
      cycleProgress: 0,
      cyclePaused: false,
      mouseX: 0,
      mouseY: 0,
      smoothMouseX: 0,
      smoothMouseY: 0,
      layoutDirty: true,
      cachedCardH: tourCard ? (tourCard.offsetHeight || 165) : 165,
      destroyed: false,
      camParams: computeCameraParams(mapLayer.clientWidth, mapLayer.clientHeight, false)
    };

    var gl = null;
    var _projVec = null;

    function getTargetPixelRatio() {
      return 1.5;
    }

    function teardownWebGL() {
      if (!gl) return;
      try {
        if (Array.isArray(gl.geometries)) {
          gl.geometries.forEach(function (g) { try { if (g && g.dispose) g.dispose(); } catch (e) {} });
        }
        if (Array.isArray(gl.materials)) {
          gl.materials.forEach(function (m) { try { if (m && m.dispose) m.dispose(); } catch (e) {} });
        }
        if (gl.shadowTex) gl.shadowTex.dispose();
        if (gl.featheredStripTex) gl.featheredStripTex.dispose();
        if (gl.envRT) gl.envRT.dispose();
        if (gl.renderer) gl.renderer.dispose();
      } catch (e) {}
      gl = null;
    }

    function activateSvgFallback(reason) {
      teardownWebGL();
      state.mode = 'svg-fallback';
      if (stage) stage.setAttribute('data-orbit-engine', 'svg-fallback');
      if (canvas) canvas.hidden = true;
      if (fallbackSvg) fallbackSvg.hidden = false;
      drawFallbackSvg();
      if (reason && typeof console !== 'undefined' && console.info) {
        console.info('[DFS Orbit] Using 3D SVG fallback:', reason);
      }
    }

    function initWebGL() {
      if (!canvas || typeof window.THREE === 'undefined') {
        activateSvgFallback('THREE not loaded');
        return false;
      }
      var THREE = window.THREE;
      try {
        var renderer = new THREE.WebGLRenderer({
          canvas: canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'default'
        });
        renderer.setPixelRatio(getTargetPixelRatio());
        renderer.setClearColor(0x000000, 0);
        if (THREE.ACESFilmicToneMapping) {
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.06;
        }

        var scene = new THREE.Scene();
        var envRT = createStudioEnvTexture(THREE, renderer);
        scene.environment = envRT.texture;
        var featheredStripTex = createFeatheredStripTexture(THREE);

        var camera = new THREE.PerspectiveCamera(FOV_DEG, state.camParams.aspect, 0.5, 120);

        // Daylight Studio lighting for the 3D Orbital Track
        scene.add(new THREE.HemisphereLight(0xF6FCFD, 0x7BA5AE, 1.08));
        var keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.40);
        keyLight.position.set(7, 16, 10);
        scene.add(keyLight);

        var rimLight = new THREE.DirectionalLight(0x4CF0FF, 0.78);
        rimLight.position.set(-10, 7, -8);
        scene.add(rimLight);

        var ringGroup = new THREE.Group();
        scene.add(ringGroup);

        // 1. Soft grounded shadow under the 3D orbital track
        var shadowCanvas = createRadialShadowCanvas();
        var shadowTex = new THREE.CanvasTexture(shadowCanvas);
        var shadowGeo = new THREE.PlaneGeometry(RX * 2.18, RZ * 2.18);
        var shadowMat = new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.48
        });
        var shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        shadowMesh.rotation.x = -Math.PI / 2;
        shadowMesh.position.y = -0.32;
        ringGroup.add(shadowMesh);

        // 2. Smooth Multi-Layer Precision 3D Orbital Track
        // Layer A: Slim Glossy Glass-Teal Main Track + Soft Silhouette Aura Ribbon
        var mainCurve = buildEllipseCurve(THREE, RX, RZ, 0);
        var torusGeo = new THREE.TubeGeometry(mainCurve, 240, RING_TUBE, 28, true);
        var torusMat = new THREE.MeshStandardMaterial({
          color: 0x027682,
          emissive: 0x01343C,
          emissiveIntensity: 0.24,
          metalness: 0.30,
          roughness: 0.16,
          envMapIntensity: 1.22,
          transparent: true,
          opacity: 0.92
        });
        var torusMesh = new THREE.Mesh(torusGeo, torusMat);
        torusMesh.scale.set(1, 0.62, 1);
        ringGroup.add(torusMesh);

        var auraRibbon = createFeatheredEllipseRibbon(
          THREE, RX, RZ, 0.0, 0.25, 192, 0x1CC0D1, 0.30, THREE.AdditiveBlending, featheredStripTex
        );
        auraRibbon.renderOrder = 1;
        ringGroup.add(auraRibbon);

        // Layer B: Feathered Outer Dark-Teal Gauge Rail & Inner Cyan Hairline Rail
        var outerRibbon = createFeatheredEllipseRibbon(
          THREE, RX + 0.32, RZ + 0.32, -0.02, 0.055, 192, 0x01535B, 0.52, THREE.NormalBlending, featheredStripTex
        );
        outerRibbon.renderOrder = 1;
        ringGroup.add(outerRibbon);

        var innerRibbon = createFeatheredEllipseRibbon(
          THREE, RX - 0.28, RZ - 0.28, 0.04, 0.048, 192, 0x6CF3FF, 0.78, THREE.AdditiveBlending, featheredStripTex
        );
        innerRibbon.renderOrder = 2;
        ringGroup.add(innerRibbon);

        // 3. Synchronized 360° Luminous Orbital Progress Sweep & Leading Comet Head
        var progressArc = createTaperedRibbon(THREE, 128, 0x9EF9FF, featheredStripTex);
        progressArc.mesh.renderOrder = 2;
        ringGroup.add(progressArc.mesh);

        var progressHead = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 24, 20),
          new THREE.MeshBasicMaterial({
            color: 0xFFFFFF,
            transparent: true,
            opacity: 0.98,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        progressHead.renderOrder = 3;
        ringGroup.add(progressHead);

        var progressHalo = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 24, 20),
          new THREE.MeshBasicMaterial({
            color: 0x4CF0FF,
            transparent: true,
            opacity: 0.42,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        );
        progressHalo.renderOrder = 3;
        ringGroup.add(progressHalo);

        // 4. 8 Glowing 8C Anchor Pads synced with each module card
        var padGeo = new THREE.BoxGeometry(0.32, 0.05, 0.32);
        var pads = items.map(function () {
          var padMat = new THREE.MeshBasicMaterial({
            color: 0x9EF9FF,
            transparent: true,
            opacity: 0.92
          });
          var mesh = new THREE.Mesh(padGeo, padMat);
          ringGroup.add(mesh);
          return mesh;
        });

        canvas.addEventListener('webglcontextlost', function (e) {
          e.preventDefault();
          activateSvgFallback('webglcontextlost');
        }, false);

        canvas.hidden = false;
        if (fallbackSvg) fallbackSvg.hidden = true;
        state.mode = 'webgl';
        if (stage) stage.setAttribute('data-orbit-engine', 'webgl');

        var geometries = [
          shadowGeo,
          torusGeo,
          auraRibbon.geometry,
          outerRibbon.geometry,
          innerRibbon.geometry,
          progressArc.geo,
          progressHead.geometry,
          progressHalo.geometry,
          padGeo
        ];
        var materials = [
          shadowMat,
          torusMat,
          auraRibbon.material,
          outerRibbon.material,
          innerRibbon.material,
          progressArc.mesh.material,
          progressHead.material,
          progressHalo.material
        ].concat(pads.map(function (p) { return p.material; }));

        gl = {
          THREE: THREE,
          renderer: renderer,
          scene: scene,
          camera: camera,
          envRT: envRT,
          shadowTex: shadowTex,
          featheredStripTex: featheredStripTex,
          geometries: geometries,
          materials: materials,
          progressArc: progressArc,
          progressHead: progressHead,
          progressHalo: progressHalo,
          pads: pads
        };
        return true;
      } catch (err) {
        activateSvgFallback(err && err.message ? err.message : 'WebGL error');
        return false;
      }
    }

    function syncCamera() {
      var w = (state.isMobile && canvas && canvas.clientWidth) ? canvas.clientWidth : (mapLayer.clientWidth || 1280);
      var h = (state.isMobile && canvas && canvas.clientHeight) ? canvas.clientHeight : (mapLayer.clientHeight || 680);
      state.camParams = computeCameraParams(w, h, state.isMobile);

      if (gl) {
        var cam = state.camParams;
        gl.camera.aspect = cam.aspect;
        gl.camera.position.set(cam.camX, cam.camY, cam.camZ);
        gl.camera.lookAt(0, typeof cam.targetY === 'number' ? cam.targetY : TARGET_Y, TARGET_Z);
        gl.camera.updateProjectionMatrix();
        gl.camera.updateMatrixWorld();
        gl.renderer.setPixelRatio(getTargetPixelRatio());
        gl.renderer.setSize(w, h, false);
      }
    }

    function applyStageParallax() {
      if (!parallaxEl) return;
      if (
        state.isMobile ||
        prefersReducedMotion ||
        state.detailMode ||
        (Math.abs(state.smoothMouseX) < 0.002 && Math.abs(state.smoothMouseY) < 0.002)
      ) {
        if (parallaxEl.style.transform) parallaxEl.style.transform = '';
        return;
      }
      var rx = (-state.smoothMouseY * 2.0).toFixed(3);
      var ry = (state.smoothMouseX * 2.0).toFixed(3);
      var tiltMag = Math.max(Math.abs(state.smoothMouseX), Math.abs(state.smoothMouseY));
      var s = (1 + 0.022 * tiltMag).toFixed(4);
      parallaxEl.style.transform = 'perspective(1400px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) scale(' + s + ')';
    }

    function project3D(x, y, z) {
      if (gl) {
        if (!_projVec) _projVec = new gl.THREE.Vector3();
        _projVec.set(x, y, z).project(gl.camera);
        return {
          px: (_projVec.x * 0.5 + 0.5) * state.camParams.w,
          py: (-_projVec.y * 0.5 + 0.5) * state.camParams.h,
          ndcZ: _projVec.z
        };
      }
      return projectPureJS(x, y, z, state.camParams);
    }

    function buildEllipsePathD(yLevel, scaleR) {
      var pts = [];
      var steps = 180;
      var sr = scaleR || 1;
      for (var i = 0; i <= steps; i++) {
        var a = (i / steps) * Math.PI * 2;
        var p = project3D(RX * sr * Math.cos(a), yLevel, RZ * sr * Math.sin(a));
        pts.push((i === 0 ? 'M ' : 'L ') + p.px.toFixed(2) + ' ' + p.py.toFixed(2));
      }
      return pts.join(' ') + ' Z';
    }

    function drawFallbackSvg() {
      if (!fallbackSvg || state.mode !== 'svg-fallback') return;
      var w = state.camParams.w;
      var h = state.camParams.h;
      fallbackSvg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      fallbackSvg.setAttribute('shape-rendering', 'geometricPrecision');

      var shadowD = buildEllipsePathD(-0.34, 1.03);
      var bodyD = buildEllipsePathD(0.0, 1.0);
      var ridgeBackD = buildEllipsePathD(0.10, 1.0);
      var right = project3D(RX, 0, 0);
      var ringPixelWidth = Math.max(12, Math.round((right.px - w * 0.5) * 0.044));
      var dashOffset = (100 * (1 - (state.cycleProgress || 0))).toFixed(2);

      fallbackSvg.innerHTML =
        '<defs>' +
          '<linearGradient id="nxFallbackRingGrad" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#047480" stop-opacity="0.88" />' +
            '<stop offset="52%" stop-color="#0699A8" stop-opacity="0.96" />' +
            '<stop offset="100%" stop-color="#014D55" stop-opacity="0.98" />' +
          '</linearGradient>' +
          '<filter id="nxFallbackBlur"><feGaussianBlur stdDeviation="8" /></filter>' +
        '</defs>' +
        '<path d="' + shadowD + '" fill="none" stroke="rgba(1, 36, 44, 0.28)" stroke-width="' + Math.round(ringPixelWidth * 1.4) + '" filter="url(#nxFallbackBlur)" />' +
        '<path d="' + bodyD + '" fill="none" stroke="url(#nxFallbackRingGrad)" stroke-width="' + ringPixelWidth + '" />' +
        '<path id="nxFallbackProgressPath" d="' + ridgeBackD + '" pathLength="100" fill="none" stroke="#9EF9FF" stroke-opacity="0.92" stroke-linecap="round" stroke-width="' + Math.max(2.5, Math.round(ringPixelWidth * 0.26)) + '" stroke-dasharray="100" stroke-dashoffset="' + dashOffset + '" />';
    }

    function updateLayoutAndCards() {
      if (state.isMobile) return;
      var total = items.length;
      if (!total) return;

      var frontLow = project3D(0, PAD_Y, RZ);
      var ringFront = project3D(0, 0, RZ);
      var stageH = state.camParams.h;

      if (tourCard) {
        // Lock Tour Card cleanly below the front ring & active downward arrow across all desktop widths
        var cardH = state.cachedCardH || 165;
        var desiredTop = Math.round(Math.max(frontLow.py, ringFront.py) + 26);
        var maxTop = Math.max(24, stageH - cardH - 14);
        var actualTop = Math.min(desiredTop, maxTop);
        var actualBottom = Math.max(14, stageH - (actualTop + cardH));
        if (tourCard._nxTop !== actualTop) {
          tourCard.style.bottom = 'auto';
          tourCard.style.top = actualTop + 'px';
          tourCard._nxTop = actualTop;
        }
        if (stage._nxDockBottom !== actualBottom) {
          stage.style.setProperty('--nx-eco-dock-bottom', actualBottom + 'px');
          stage._nxDockBottom = actualBottom;
        }
      }

      if (heroBeam) {
        var beamDisp = gl ? 'none' : '';
        if (heroBeam.style.display !== beamDisp) heroBeam.style.display = beamDisp;
      }

      for (var i = 0; i < total; i++) {
        var item = items[i];
        var card = getCardEl(item.id);
        var off = i - state.smoothIndex;
        while (off > total / 2) off -= total;
        while (off < -total / 2) off += total;

        var angleDeg = angleForOffset(off);
        var rad = (angleDeg * Math.PI) / 180;
        var x3d = RX * Math.cos(rad);
        var z3d = RZ * Math.sin(rad);

        var absOff = Math.abs(off);
        var isActiveSlot = absOff < 0.52;

        if (gl && gl.pads[i]) {
          gl.pads[i].position.set(x3d, PAD_Y, z3d);
          gl.pads[i].rotation.y = -rad;
          gl.pads[i].visible = true;
        }

        if (!card) continue;
        var pt = project3D(x3d, PAD_Y, z3d);
        var depth = (Math.sin(rad) + 1) / 2;
        var rotY = Math.round(-Math.cos(rad) * 16);
        var scale = (0.85 + depth * 0.15).toFixed(3);
        var opacity = (0.86 + depth * 0.14).toFixed(2);
        var zIdx = String(Math.round(8 + depth * 12));
        var nextTf = 'translate3d(' + pt.px.toFixed(1) + 'px, ' + pt.py.toFixed(1) + 'px, 0) translate(-50%, -100%) translateY(-8px) scale(' + scale + ') rotateY(' + rotY + 'deg)';

        if (card._nxActive !== isActiveSlot) {
          card.classList.toggle('is-active', isActiveSlot);
          card._nxActive = isActiveSlot;
        }
        if (card._nxTf !== nextTf) {
          card.style.transform = nextTf;
          card._nxTf = nextTf;
        }
        if (card._nxZ !== zIdx) {
          card.style.zIndex = zIdx;
          card._nxZ = zIdx;
        }
        if (card._nxOp !== opacity) {
          card.style.opacity = opacity;
          card._nxOp = opacity;
        }
        if (card._nxPe !== 'auto') {
          card.style.pointerEvents = 'auto';
          card._nxPe = 'auto';
        }
      }
    }

    function updateOverlayAndBeams() {
      if (gl && gl.progressArc) {
        updateOrbitalProgressSweep(gl.progressArc, gl.progressHead, gl.progressHalo, state.cycleProgress);
      } else if (state.mode === 'svg-fallback' && fallbackSvg) {
        var fp = fallbackSvg.querySelector('#nxFallbackProgressPath');
        if (fp) fp.setAttribute('stroke-dashoffset', (100 * (1 - (state.cycleProgress || 0))).toFixed(2));
      }
    }

    function shortestDiff(target, current, total) {
      var diff = target - current;
      while (diff > total / 2) diff -= total;
      while (diff < -total / 2) diff += total;
      return diff;
    }

    function renderFrame(now) {
      if (state.destroyed) return;
      state.rafId = null;

      if (!state.lastTime) state.lastTime = now;
      var dt = Math.min(0.05, Math.max(0.001, (now - state.lastTime) / 1000));
      state.lastTime = now;

      var total = items.length || 8;
      var diff = shortestDiff(state.targetIndex, state.smoothIndex, total);
      if (prefersReducedMotion || Math.abs(diff) < 0.0015) {
        state.smoothIndex = state.targetIndex;
      } else {
        state.smoothIndex = (state.smoothIndex + diff * (1 - Math.exp(-4.8 * dt)) + total) % total;
      }

      // Smooth 2.5D whole-stage parallax damping
      var pLerp = prefersReducedMotion ? 1 : (1 - Math.exp(-6.5 * dt));
      state.smoothMouseX += (state.mouseX - state.smoothMouseX) * pLerp;
      state.smoothMouseY += (state.mouseY - state.smoothMouseY) * pLerp;

      if (!state.detailMode && state.inView && !document.hidden) {
        if (!prefersReducedMotion && !state.cyclePaused) {
          state.cycleProgress += dt / cycleDurationSec;
          if (state.cycleProgress >= 1) {
            state.cycleProgress = 0;
            if (onCycleComplete) onCycleComplete();
          }
        }
        var isOrbitMoving = Math.abs(diff) >= 0.0015 || state.layoutDirty;
        var isParallaxMoving = Math.abs(state.mouseX - state.smoothMouseX) > 0.002
          || Math.abs(state.mouseY - state.smoothMouseY) > 0.002;

        if (isParallaxMoving || state.layoutDirty) {
          applyStageParallax();
        }
        if (isOrbitMoving) {
          updateLayoutAndCards();
          state.layoutDirty = false;
        }
        // Always update 60fps when progress sweep or camera/orbit is active (no 80ms frame-skip stutter)
        updateOverlayAndBeams();
        if (gl) {
          gl.renderer.render(gl.scene, gl.camera);
        }

        var needsMoreAnim = (!prefersReducedMotion && !state.cyclePaused)
          || Math.abs(diff) >= 0.0015
          || isParallaxMoving;
        if (needsMoreAnim) {
          state.rafId = window.requestAnimationFrame(renderFrame);
        }
      }
    }

    var mobileCycleTimer = null;
    var resizeRaf = 0;

    function stopMobileCycleTimer() {
      if (mobileCycleTimer) {
        clearInterval(mobileCycleTimer);
        mobileCycleTimer = null;
      }
    }

    function syncMobileCycleTimer() {
      var shouldRun = state.isMobile
        && !state.destroyed
        && !state.detailMode
        && !state.cyclePaused
        && state.inView
        && !document.hidden
        && !prefersReducedMotion;
      if (!shouldRun) {
        stopMobileCycleTimer();
        return;
      }
      if (mobileCycleTimer) return;
      state.lastTime = performance.now();
      mobileCycleTimer = setInterval(function () {
        if (state.destroyed || state.detailMode || state.cyclePaused || !state.inView || document.hidden) {
          stopMobileCycleTimer();
          return;
        }
        var now = performance.now();
        var dt = Math.min(1000, Math.max(0, now - (state.lastTime || now)));
        state.lastTime = now;
        state.cycleProgress += (dt / 1000) / cycleDurationSec;
        if (state.cycleProgress >= 1) {
          state.cycleProgress = 0;
          if (onCycleComplete) onCycleComplete();
        }
      }, 250);
    }

    function scheduleRender() {
      if (state.destroyed || state.detailMode || !state.inView || document.hidden) {
        stopMobileCycleTimer();
        return;
      }
      if (state.isMobile) {
        if (state.rafId) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = null;
        }
        syncMobileCycleTimer();
        return;
      }
      stopMobileCycleTimer();
      if (!state.rafId) {
        state.lastTime = 0;
        state.rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    function handleMouseMove(e) {
      if (state.isMobile || prefersReducedMotion || state.detailMode || !mapLayer) return;
      var rect = mapLayer.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      state.mouseX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      state.mouseY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      scheduleRender();
    }

    function handleMouseLeave() {
      state.mouseX = 0;
      state.mouseY = 0;
      scheduleRender();
    }

    function handleResize() {
      state.layoutDirty = true;
      if (tourCard) state.cachedCardH = tourCard.offsetHeight || 165;
      state.isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
      if (state.isMobile) {
        state.mouseX = 0;
        state.mouseY = 0;
        state.smoothMouseX = 0;
        state.smoothMouseY = 0;
        if (tourCard) {
          tourCard.style.top = '';
          tourCard.style.bottom = '';
          tourCard._nxTop = null;
        }
        stage.style.removeProperty('--nx-eco-dock-bottom');
        stage._nxDockBottom = null;
        if (heroBeam) {
          heroBeam.style.top = '';
          heroBeam.style.bottom = '';
          heroBeam.style.height = '';
        }
      }
      if (!state.isMobile) {
        applyStageParallax();
        syncCamera();
        if (state.mode === 'svg-fallback') drawFallbackSvg();
        updateLayoutAndCards();
        if (gl) {
          updateOverlayAndBeams();
          gl.renderer.render(gl.scene, gl.camera);
        }
      } else if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      scheduleRender();
    }

    function queueResize() {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(function () {
        resizeRaf = 0;
        handleResize();
      });
    }

    initWebGL();
    handleResize();

    if (mapLayer) {
      mapLayer.addEventListener('mousemove', handleMouseMove, { passive: true });
      mapLayer.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    }

    var resizeObserver = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(queueResize);
      resizeObserver.observe(mapLayer);
      if (tourCard) resizeObserver.observe(tourCard);
    }
    function handleVisibilityChange() {
      if (document.hidden) {
        stopMobileCycleTimer();
        if (state.rafId) {
          window.cancelAnimationFrame(state.rafId);
          state.rafId = null;
        }
      } else {
        state.lastTime = 0;
        scheduleRender();
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', queueResize, { passive: true });

    var intersectionObserver = null;
    if (typeof IntersectionObserver === 'function' && stage) {
      intersectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var nextInView = !!entry.isIntersecting;
          var changed = nextInView !== state.inView;
          state.inView = nextInView;
          if (changed && onInViewChange) onInViewChange(state.inView);
          if (state.inView) {
            scheduleRender();
          } else {
            stopMobileCycleTimer();
            if (state.rafId) {
              window.cancelAnimationFrame(state.rafId);
              state.rafId = null;
            }
          }
        });
      }, { threshold: 0.05 });
      intersectionObserver.observe(stage);
    }

    return {
      setTargetIndex: function (idx, instant) {
        var total = items.length || 8;
        state.targetIndex = ((idx % total) + total) % total;
        state.layoutDirty = true;
        if (tourCard) state.cachedCardH = tourCard.offsetHeight || 165;
        if (instant || prefersReducedMotion) {
          state.smoothIndex = state.targetIndex;
          updateLayoutAndCards();
          state.layoutDirty = false;
        }
        scheduleRender();
      },
      invalidateLayout: function () {
        state.layoutDirty = true;
        if (tourCard) state.cachedCardH = tourCard.offsetHeight || 165;
        scheduleRender();
      },
      setDetailMode: function (isDetail) {
        state.detailMode = !!isDetail;
        if (!state.detailMode) {
          handleResize();
        } else {
          stopMobileCycleTimer();
          if (state.rafId) {
            window.cancelAnimationFrame(state.rafId);
            state.rafId = null;
          }
        }
      },
      setCyclePaused: function (paused) {
        state.cyclePaused = !!paused;
        if (state.cyclePaused) {
          stopMobileCycleTimer();
        } else {
          scheduleRender();
        }
      },
      resetCycle: function () {
        state.cycleProgress = 0;
        updateOverlayAndBeams();
        if (gl) gl.renderer.render(gl.scene, gl.camera);
        scheduleRender();
      },
      getCycleProgress: function () {
        return state.cycleProgress;
      },
      getMode: function () {
        return state.mode;
      },
      destroy: function () {
        state.destroyed = true;
        stopMobileCycleTimer();
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        if (state.rafId) window.cancelAnimationFrame(state.rafId);
        if (resizeObserver) resizeObserver.disconnect();
        if (intersectionObserver) intersectionObserver.disconnect();
        if (mapLayer) {
          mapLayer.removeEventListener('mousemove', handleMouseMove);
          mapLayer.removeEventListener('mouseleave', handleMouseLeave);
        }
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('resize', queueResize);
        teardownWebGL();
      }
    };
  }

  window.DFSEcoOrbit3D = { init: init };
})();
