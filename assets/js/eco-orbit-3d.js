/**
 * DFS Smart Factory 3D Orbital Ring & Projection Engine
 * - Renders a glossy 3D Teal Torus via Three.js WebGL (with automatic multi-layer 3D SVG fallback)
 * - Projects 3D ring coordinates directly to 2D pixels for 0px module alignment across all viewports
 */
(function () {
  'use strict';

  var RX = 8.4;
  var RZ = 5.2;
  var RING_TUBE = 0.36;
  var PAD_Y = 0.285;
  var FOV_DEG = 34;
  var PITCH_DEG = 34;
  var TARGET_Y = -0.35;
  var TARGET_Z = 0.15;

  // Ordered offsets around the 3D ring: 0 is front-center (90 deg), +/-5 meet at back-center (270 deg === -90 deg)
  var SLOT_OFFSETS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  var SLOT_ANGLES = [270, 244, 218, 188, 155, 90, 25, -8, -38, -64, -90];

  function angleForOffset(off) {
    if (off <= -5) return 270;
    if (off >= 5) return -90;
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

  function computeCameraParams(w, h) {
    var safeW = Math.max(320, w || 1280);
    var safeH = Math.max(240, h || 680);
    var aspect = safeW / safeH;
    var fovRad = (FOV_DEG * Math.PI) / 180;
    var tanHalfV = Math.tan(fovRad / 2);
    var effAspect = Math.min(aspect, 2.25);
    var dist = Math.max(15.0, RX / (0.78 * tanHalfV * effAspect));
    var pitchRad = (PITCH_DEG * Math.PI) / 180;
    var camY = TARGET_Y + dist * Math.sin(pitchRad);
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
      camZ: camZ
    };
  }

  // Pure JS perspective projection matching Three.js PerspectiveCamera.lookAt(0, TARGET_Y, TARGET_Z)
  function projectPureJS(x, y, z, cam) {
    var fx = 0 - cam.camX;
    var fy = TARGET_Y - cam.camY;
    var fz = TARGET_Z - cam.camZ;
    var fl = Math.hypot(fx, fy, fz) || 1;
    fx /= fl; fy /= fl; fz /= fl;

    // right = normalize(forward x (0,1,0)) = (fz, 0, -fx) -> normalized
    var rx = -fz;
    var ry = 0;
    var rz = fx;
    var rl = Math.hypot(rx, rz) || 1;
    rx /= rl; rz /= rl;

    // up = cross(right, forward) — note Three.js forward points along -Z in view space
    // Simpler exact basis: viewZ = normalize(camPos - target), viewX = normalize(up x viewZ), viewY = viewZ x viewX
    var vzx = -fx, vzy = -fy, vzz = -fz;
    // upRef (0,1,0) x viewZ = (vzz, 0, -vzx)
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
    var cz = dx * vzx + dy * vzy + dz * vzz; // positive along camera back, so point in front has cz < 0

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
    var g = ctx.createRadialGradient(256, 256, 184, 256, 256, 254);
    g.addColorStop(0.0, 'rgba(1, 30, 38, 0)');
    g.addColorStop(0.32, 'rgba(1, 30, 38, 0.16)');
    g.addColorStop(0.62, 'rgba(1, 30, 38, 0.38)');
    g.addColorStop(0.84, 'rgba(1, 30, 38, 0.14)');
    g.addColorStop(1.0, 'rgba(1, 30, 38, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    return c;
  }

  function createStudioEnvTexture(THREE, renderer) {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    var ctx = c.getContext('2d');
    var bg = ctx.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0.0, '#E8FDFF');
    bg.addColorStop(0.16, '#FFFFFF');
    bg.addColorStop(0.28, '#6BEAF5');
    bg.addColorStop(0.48, '#048794');
    bg.addColorStop(0.68, '#014750');
    bg.addColorStop(1.0, '#001C22');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 256);

    // Crisp studio softbox reflection highlights for glossy clearcoat
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.beginPath();
    ctx.ellipse(150, 52, 96, 18, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(380, 60, 80, 14, 0.08, 0, Math.PI * 2);
    ctx.fill();

    var tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    var pmrem = new THREE.PMREMGenerator(renderer);
    var envRT = pmrem.fromEquirectangular(tex);
    tex.dispose();
    pmrem.dispose();
    return envRT;
  }

  function buildEllipseCurve(THREE, rx, rz, yOffset) {
    var pts = [];
    var segments = 96;
    for (var i = 0; i < segments; i++) {
      var a = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(rx * Math.cos(a), yOffset, rz * Math.sin(a)));
    }
    return new THREE.CatmullRomCurve3(pts, true);
  }

  function init(opts) {
    var stage = opts.stage;
    var mapLayer = opts.mapLayer;
    var canvas = opts.canvas;
    var fallbackSvg = opts.fallbackSvg;
    var tourCard = opts.tourCard;
    var heroBeam = opts.heroBeam;
    var items = opts.items || [];
    var getCardEl = opts.getCardEl;
    var prefersReducedMotion = !!opts.prefersReducedMotion;

    var state = {
      mode: 'svg-fallback',
      targetIndex: 0,
      smoothIndex: 0,
      detailMode: false,
      inView: true,
      isMobile: false,
      rafId: null,
      lastTime: 0,
      cometPhase: 0,
      destroyed: false,
      camParams: computeCameraParams(mapLayer.clientWidth, mapLayer.clientHeight)
    };

    var gl = null; // Three.js runtime bundle if active

    function teardownWebGL() {
      if (!gl) return;
      try {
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
          powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0x000000, 0);
        if (THREE.ACESFilmicToneMapping) {
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.08;
        }

        var scene = new THREE.Scene();
        var envRT = createStudioEnvTexture(THREE, renderer);
        scene.environment = envRT.texture;

        var camera = new THREE.PerspectiveCamera(FOV_DEG, state.camParams.aspect, 0.5, 120);

        // Daylight + high-contrast Teal studio lighting
        scene.add(new THREE.HemisphereLight(0xC8F8FC, 0x011A20, 0.78));
        var keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.55);
        keyLight.position.set(6, 15, 10);
        scene.add(keyLight);

        var rimLight = new THREE.DirectionalLight(0x28E2F2, 0.85);
        rimLight.position.set(-9, 6, -7);
        scene.add(rimLight);

        var frontAccent = new THREE.PointLight(0x4CF0FF, 0.95, 16);
        frontAccent.position.set(0, 1.6, RZ + 0.6);
        scene.add(frontAccent);

        var ringGroup = new THREE.Group();
        scene.add(ringGroup);

        // 1. Tightly grounded soft cast ground shadow directly under the 3D tube
        var shadowCanvas = createRadialShadowCanvas();
        var shadowTex = new THREE.CanvasTexture(shadowCanvas);
        var shadowGeo = new THREE.PlaneGeometry(RX * 2.24, RZ * 2.24);
        var shadowMat = new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.85
        });
        var shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
        shadowMesh.rotation.x = -Math.PI / 2;
        shadowMesh.position.y = -0.30;
        ringGroup.add(shadowMesh);

        // 2. Main sculpted glossy 3D elliptical TubeGeometry (uniform circular cross-section + undistorted normals)
        var mainCurve = buildEllipseCurve(THREE, RX, RZ, 0);
        var torusGeo = new THREE.TubeGeometry(mainCurve, 180, RING_TUBE, 36, true);
        var torusMat = new THREE.MeshPhysicalMaterial({
          color: 0x026E79,
          emissive: 0x012B32,
          emissiveIntensity: 0.24,
          metalness: 0.30,
          roughness: 0.16,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.2
        });
        var torusMesh = new THREE.Mesh(torusGeo, torusMat);
        torusMesh.scale.set(1, 0.78, 1);
        ringGroup.add(torusMesh);

        // 3. Top luminous specular cyan ridge along the crown of the 3D tube
        var ridgeCurve = buildEllipseCurve(THREE, RX, RZ, 0.278);
        var ridgeGeo = new THREE.TubeGeometry(ridgeCurve, 180, 0.032, 12, true);
        var ridgeMat = new THREE.MeshBasicMaterial({
          color: 0x9EF9FF,
          transparent: true,
          opacity: 0.86
        });
        var ridgeMesh = new THREE.Mesh(ridgeGeo, ridgeMat);
        ringGroup.add(ridgeMesh);

        // 4. Two smooth bead-trail energy comets orbiting strictly along the 3D ellipse
        var cometBeadGeo = new THREE.SphereGeometry(1, 12, 10);
        var cometTrails = [];
        for (var cIdx = 0; cIdx < 2; cIdx++) {
          var beads = [];
          for (var k = 0; k < 10; k++) {
            var radius = 0.095 - k * 0.0078;
            var beadMat = new THREE.MeshBasicMaterial({
              color: k < 3 ? 0xE6FFFF : 0x4CF0FF,
              transparent: true,
              opacity: Math.max(0.12, 0.92 - k * 0.085),
              blending: THREE.AdditiveBlending,
              depthWrite: false
            });
            var bead = new THREE.Mesh(cometBeadGeo, beadMat);
            bead.scale.set(radius, radius, radius);
            ringGroup.add(bead);
            beads.push(bead);
          }
          cometTrails.push(beads);
        }

        // 5. 10 Glowing Anchor Pads synced with each module card
        var padGeo = new THREE.CylinderGeometry(0.19, 0.24, 0.05, 24);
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

        gl = {
          THREE: THREE,
          renderer: renderer,
          scene: scene,
          camera: camera,
          envRT: envRT,
          cometTrails: cometTrails,
          pads: pads
        };
        return true;
      } catch (err) {
        activateSvgFallback(err && err.message ? err.message : 'WebGL error');
        return false;
      }
    }

    function syncCamera() {
      var w = mapLayer.clientWidth || 1280;
      var h = mapLayer.clientHeight || 680;
      state.camParams = computeCameraParams(w, h);

      if (gl) {
        var cam = state.camParams;
        gl.camera.aspect = cam.aspect;
        gl.camera.position.set(cam.camX, cam.camY, cam.camZ);
        gl.camera.lookAt(0, TARGET_Y, TARGET_Z);
        gl.camera.updateProjectionMatrix();
        gl.camera.updateMatrixWorld();
        gl.renderer.setSize(w, h, false);
      }
    }

    function project3D(x, y, z) {
      if (gl) {
        var v = new gl.THREE.Vector3(x, y, z);
        v.project(gl.camera);
        return {
          px: (v.x * 0.5 + 0.5) * state.camParams.w,
          py: (-v.y * 0.5 + 0.5) * state.camParams.h,
          ndcZ: v.z
        };
      }
      return projectPureJS(x, y, z, state.camParams);
    }

    function buildEllipsePathD(yLevel, scaleR) {
      var pts = [];
      var steps = 96;
      var sr = scaleR || 1;
      for (var i = 0; i <= steps; i++) {
        var a = (i / steps) * Math.PI * 2;
        var p = project3D(RX * sr * Math.cos(a), yLevel, RZ * sr * Math.sin(a));
        pts.push((i === 0 ? 'M ' : 'L ') + p.px.toFixed(1) + ' ' + p.py.toFixed(1));
      }
      return pts.join(' ') + ' Z';
    }

    function drawFallbackSvg() {
      if (!fallbackSvg || state.mode !== 'svg-fallback') return;
      var w = state.camParams.w;
      var h = state.camParams.h;
      fallbackSvg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);

      var shadowD = buildEllipsePathD(-0.34, 1.03);
      var rimD = buildEllipsePathD(-0.08, 1.0);
      var bodyD = buildEllipsePathD(0.0, 1.0);
      var ridgeD = buildEllipsePathD(0.18, 1.0);

      var front = project3D(0, 0, RZ);
      var back = project3D(0, 0, -RZ);
      var right = project3D(RX, 0, 0);
      var ringPixelWidth = Math.max(18, Math.round((right.px - w * 0.5) * 0.068));

      fallbackSvg.innerHTML =
        '<defs>' +
          '<linearGradient id="nxFallbackRingGrad" x1="0%" y1="0%" x2="0%" y2="100%">' +
            '<stop offset="0%" stop-color="#047480" stop-opacity="0.88" />' +
            '<stop offset="52%" stop-color="#0699A8" stop-opacity="0.96" />' +
            '<stop offset="100%" stop-color="#014D55" stop-opacity="0.98" />' +
          '</linearGradient>' +
          '<filter id="nxFallbackBlur"><feGaussianBlur stdDeviation="8" /></filter>' +
          '<filter id="nxFallbackGlow"><feGaussianBlur stdDeviation="3" /></filter>' +
        '</defs>' +
        '<path d="' + shadowD + '" fill="none" stroke="rgba(1, 36, 44, 0.34)" stroke-width="' + Math.round(ringPixelWidth * 1.35) + '" filter="url(#nxFallbackBlur)" />' +
        '<path d="' + rimD + '" fill="none" stroke="#013D44" stroke-width="' + ringPixelWidth + '" />' +
        '<path d="' + bodyD + '" fill="none" stroke="url(#nxFallbackRingGrad)" stroke-width="' + ringPixelWidth + '" />' +
        '<path d="' + ridgeD + '" fill="none" stroke="#78F7FF" stroke-opacity="0.72" stroke-width="' + Math.max(2, Math.round(ringPixelWidth * 0.16)) + '" filter="url(#nxFallbackGlow)" />' +
        '<path d="' + ridgeD + '" fill="none" stroke="#D8FEFF" stroke-opacity="0.82" stroke-width="' + Math.max(1.5, Math.round(ringPixelWidth * 0.12)) + '" stroke-dasharray="36 220">' +
          '<animate attributeName="stroke-dashoffset" from="0" to="-256" dur="4.2s" repeatCount="indefinite" />' +
        '</path>';
      void front; void back;
    }

    function updateLayoutAndCards() {
      if (state.isMobile) return;
      var total = items.length;
      if (!total) return;

      // Anchor Hero Card & Light Beam cleanly relative to the front-center ring coordinate
      var frontRing = project3D(0, 0, RZ);
      var centerCore = project3D(0, 0.25, 0);
      var stageH = state.camParams.h;

      if (tourCard) {
        // Place Hero Card cleanly straddling the front ring with bottom padding safe inside stage
        var cardH = tourCard.offsetHeight || 240;
        var targetTop = Math.max(stageH * 0.44, Math.min(stageH - cardH - 22, frontRing.py - cardH * 0.50));
        tourCard.style.bottom = 'auto';
        tourCard.style.top = Math.round(targetTop) + 'px';
      }

      if (heroBeam) {
        var beamTop = Math.max(centerCore.py + 12, state.camParams.h * 0.44);
        var beamBottom = Math.min(state.camParams.h - 24, frontRing.py + 18);
        var beamH = Math.max(60, beamBottom - beamTop);
        heroBeam.style.bottom = 'auto';
        heroBeam.style.top = Math.round(beamTop) + 'px';
        heroBeam.style.height = Math.round(beamH) + 'px';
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

        // Update glowing pad on the 3D WebGL ring
        if (gl && gl.pads[i]) {
          gl.pads[i].position.set(x3d, PAD_Y, z3d);
          gl.pads[i].visible = !isActiveSlot;
        }

        if (!card) continue;
        var pt = project3D(x3d, PAD_Y, z3d);
        var depth = (Math.sin(rad) + 1) / 2; // 0 = back, 1 = front
        var rotY = Math.round(-Math.cos(rad) * 18);
        var scale = (0.85 + depth * 0.15).toFixed(3);

        var fadeFront = absOff < 0.88 ? Math.max(0, (absOff - 0.52) / 0.36) : 1;
        var opacity = (isActiveSlot ? 0 : (0.86 + depth * 0.14) * fadeFront).toFixed(2);

        card.classList.toggle('is-active', isActiveSlot);
        card.style.left = pt.px.toFixed(1) + 'px';
        card.style.top = pt.py.toFixed(1) + 'px';
        card.style.transform = 'translate(-50%, -100%) translateY(-8px) scale(' + scale + ') rotateY(' + rotY + 'deg)';
        card.style.zIndex = String(Math.round(8 + depth * 12));
        card.style.opacity = opacity;
        card.style.pointerEvents = isActiveSlot || fadeFront < 0.35 ? 'none' : 'auto';
      }
    }

    function updateComets(phase) {
      if (!gl || !gl.cometTrails) return;
      for (var c = 0; c < gl.cometTrails.length; c++) {
        var baseAngle = phase + c * Math.PI;
        var beads = gl.cometTrails[c];
        for (var k = 0; k < beads.length; k++) {
          var a = baseAngle - k * 0.036;
          beads[k].position.set(RX * Math.cos(a), PAD_Y + 0.015, RZ * Math.sin(a));
        }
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

      // Smooth angular orbital interpolation along the 3D curve
      var total = items.length || 10;
      var diff = shortestDiff(state.targetIndex, state.smoothIndex, total);
      if (prefersReducedMotion || Math.abs(diff) < 0.0015) {
        state.smoothIndex = state.targetIndex;
      } else {
        state.smoothIndex = (state.smoothIndex + diff * (1 - Math.exp(-7.5 * dt)) + total) % total;
      }

      if (!state.detailMode && !state.isMobile && state.inView) {
        updateLayoutAndCards();
        if (gl) {
          if (!prefersReducedMotion) {
            state.cometPhase += dt * 0.55;
          }
          updateComets(state.cometPhase);
          gl.renderer.render(gl.scene, gl.camera);
        }
        var needsMoreAnim = (gl && !prefersReducedMotion) || Math.abs(diff) >= 0.0015;
        if (needsMoreAnim) {
          state.rafId = window.requestAnimationFrame(renderFrame);
        }
      }
    }

    function scheduleRender() {
      if (state.destroyed || state.detailMode || state.isMobile || !state.inView) return;
      if (!state.rafId) {
        state.lastTime = 0;
        state.rafId = window.requestAnimationFrame(renderFrame);
      }
    }

    function handleResize() {
      state.isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
      if (state.isMobile) {
        if (tourCard) {
          tourCard.style.top = '';
          tourCard.style.bottom = '';
        }
        if (heroBeam) {
          heroBeam.style.top = '';
          heroBeam.style.bottom = '';
          heroBeam.style.height = '';
        }
        return;
      }
      syncCamera();
      if (state.mode === 'svg-fallback') drawFallbackSvg();
      updateLayoutAndCards();
      if (gl) updateComets(state.cometPhase);
      scheduleRender();
    }

    initWebGL();
    handleResize();

    var resizeObserver = null;
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(mapLayer);
      if (tourCard) resizeObserver.observe(tourCard);
    }
    window.addEventListener('resize', handleResize, { passive: true });

    var intersectionObserver = null;
    if (typeof IntersectionObserver === 'function' && stage) {
      intersectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          state.inView = entry.isIntersecting;
          if (state.inView) scheduleRender();
        });
      }, { threshold: 0.05 });
      intersectionObserver.observe(stage);
    }

    return {
      setTargetIndex: function (idx, instant) {
        var total = items.length || 10;
        state.targetIndex = ((idx % total) + total) % total;
        if (instant || prefersReducedMotion) {
          state.smoothIndex = state.targetIndex;
          updateLayoutAndCards();
        }
        scheduleRender();
      },
      setDetailMode: function (isDetail) {
        state.detailMode = !!isDetail;
        if (!state.detailMode) {
          handleResize();
        }
      },
      getMode: function () {
        return state.mode;
      },
      destroy: function () {
        state.destroyed = true;
        if (state.rafId) window.cancelAnimationFrame(state.rafId);
        if (resizeObserver) resizeObserver.disconnect();
        if (intersectionObserver) intersectionObserver.disconnect();
        window.removeEventListener('resize', handleResize);
        teardownWebGL();
      }
    };
  }

  window.DFSEcoOrbit3D = { init: init };
})();
