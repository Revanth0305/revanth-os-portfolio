import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Project, SkillNode } from '../types';

interface Topology3DCanvasProps {
  activeSkillId: string | null;
  hoveredProjectId: string | null;
  onSelectProject: (project: Project) => void;
  onHoverProject: (id: string | null) => void;
  onSelectSkill: (skillId: string | null) => void;
  onWebGLError: () => void;
}

interface ProjectedLabel {
  id: string;
  kind: 'project' | 'skill' | 'core';
  x: number;
  y: number;
  visible: boolean;
  depth: number;
}

export function Topology3DCanvas({
  activeSkillId,
  hoveredProjectId,
  onSelectProject,
  onHoverProject,
  onSelectSkill,
  onWebGLError,
}: Topology3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<Map<string, HTMLButtonElement | HTMLDivElement>>(new Map());
  const activeSkillRef = useRef<string | null>(activeSkillId);
  const hoveredProjRef = useRef<string | null>(hoveredProjectId);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    activeSkillRef.current = activeSkillId;
  }, [activeSkillId]);

  useEffect(() => {
    hoveredProjRef.current = hoveredProjectId;
  }, [hoveredProjectId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      onWebGLError();
      return;
    }

    const width = container.clientWidth || 840;
    const height = container.clientHeight || 470;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.9, 9.2);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle ambient starfield
    const starCount = 190;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 6.5 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x94a3b8, size: 0.045, transparent: true, opacity: 0.45 });
    scene.add(new THREE.Points(starGeo, starMat));

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);
    const pointCyan = new THREE.PointLight(0x22d3ee, 14, 24);
    pointCyan.position.set(0, 1.5, 4);
    scene.add(pointCyan);
    const pointViolet = new THREE.PointLight(0x818cf8, 9, 20);
    pointViolet.position.set(-4, -2, -3);
    scene.add(pointViolet);

    // Orbital guide rings
    const ringMatOuter = new THREE.MeshBasicMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    });
    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.009, 8, 96), ringMatOuter);
    ringOuter.rotation.x = Math.PI / 2.25;
    ringOuter.rotation.y = 0.22;
    group.add(ringOuter);

    const ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.9, 0.008, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.24 })
    );
    ringInner.rotation.x = Math.PI / 1.8;
    ringInner.rotation.y = -0.35;
    group.add(ringInner);

    // Central core
    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.38, 1),
      new THREE.MeshStandardMaterial({
        color: 0x0b1220,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.85,
        metalness: 0.5,
        roughness: 0.2,
        wireframe: false,
      })
    );
    group.add(coreMesh);

    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.54, 1),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.35 })
    );
    group.add(coreWire);

    // Build nodes
    const projectMeshes = new Map<string, { mesh: THREE.Mesh; ring: THREE.Mesh; project: Project }>();
    const skillMeshes = new Map<string, { mesh: THREE.Mesh; skill: SkillNode }>();

    const projGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const flagshipGeo = new THREE.SphereGeometry(0.31, 28, 28);
    const skillGeo = new THREE.OctahedronGeometry(0.14, 0);

    for (const p of PROJECTS) {
      const color = new THREE.Color(p.accent);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: p.flagship ? 0.9 : 0.55,
        metalness: 0.25,
        roughness: 0.25,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(p.flagship ? flagshipGeo : projGeo, mat);
      mesh.position.set(...p.orbitPosition);
      group.add(mesh);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(p.flagship ? 0.39 : 0.3, p.flagship ? 0.43 : 0.33, 32),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
      );
      halo.position.copy(mesh.position);
      group.add(halo);

      projectMeshes.set(p.id, { mesh, ring: halo, project: p });
    }

    for (const s of SKILLS) {
      const color = new THREE.Color(s.color);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.95,
      });
      const mesh = new THREE.Mesh(skillGeo, mat);
      mesh.position.set(...s.orbitPosition);
      group.add(mesh);
      skillMeshes.set(s.id, { mesh, skill: s });
    }

    // Build connection edges
    interface EdgeEntry {
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
      projectId: string;
      skillId: string;
      color: THREE.Color;
    }
    const edges: EdgeEntry[] = [];
    for (const p of PROJECTS) {
      const pm = projectMeshes.get(p.id)!;
      for (const sid of p.skillIds) {
        const sm = skillMeshes.get(sid);
        if (!sm) continue;
        const geo = new THREE.BufferGeometry().setFromPoints([pm.mesh.position, sm.mesh.position]);
        const c = new THREE.Color(sm.skill.color);
        const mat = new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.24 });
        const line = new THREE.Line(geo, mat);
        group.add(line);
        edges.push({ line, mat, projectId: p.id, skillId: sid, color: c });
      }
    }

    // Pointer orbit interaction
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -0.18;
    let targetRotX = 0.08;
    let isHovered = false;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetRotY += dx * 0.0065;
      targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + dy * 0.005));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onEnter = () => {
      isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 840;
      const h = container.clientHeight || 470;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let rafId = 0;
    const tempVec = new THREE.Vector3();
    let frame = 0;

    const updateLabelPosition = (info: ProjectedLabel) => {
      const el = labelRefs.current.get(info.id);
      if (!el) return;
      el.style.transform = `translate3d(${info.x}px, ${info.y}px, 0) translate(-50%, -50%)`;
      el.style.zIndex = String(Math.round((1 - info.depth) * 40));
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      frame += 1;

      if (!isDragging && !isHovered && !activeSkillRef.current && !hoveredProjRef.current) {
        targetRotY += 0.0018;
      }

      group.rotation.y += (targetRotY - group.rotation.y) * 0.06;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.06;

      coreWire.rotation.y -= 0.006;
      coreWire.rotation.x += 0.003;
      coreMesh.rotation.y += 0.004;

      const sId = activeSkillRef.current;
      const pId = hoveredProjRef.current;

      // Update highlight intensities
      projectMeshes.forEach(({ mesh, ring, project }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const rMat = ring.material as THREE.MeshBasicMaterial;
        const active = pId ? project.id === pId : sId ? project.skillIds.includes(sId) : true;
        const pulse = project.flagship ? 1 + Math.sin(frame * 0.04) * 0.06 : 1;
        const scale = active ? (pId === project.id ? 1.28 : pulse) : 0.78;
        mesh.scale.setScalar(scale);
        ring.scale.setScalar(scale * 1.05);
        ring.lookAt(camera.position);
        mat.opacity = active ? 1 : 0.2;
        mat.emissiveIntensity = pId === project.id ? 1.35 : active ? (project.flagship ? 0.95 : 0.55) : 0.12;
        rMat.opacity = active ? (pId === project.id ? 0.95 : 0.45) : 0.06;
      });

      skillMeshes.forEach(({ mesh, skill }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const proj = pId ? PROJECTS.find((x) => x.id === pId) : null;
        const active = proj ? proj.skillIds.includes(skill.id) : sId ? skill.id === sId : true;
        mesh.rotation.y += 0.01;
        mesh.scale.setScalar(sId === skill.id ? 1.35 : active ? 1 : 0.7);
        mat.opacity = active ? 0.95 : 0.16;
        mat.emissiveIntensity = active && (sId === skill.id || Boolean(proj)) ? 1.15 : 0.35;
      });

      for (const e of edges) {
        const focused = (pId && e.projectId === pId) || (sId && e.skillId === sId);
        const dim = Boolean(pId || sId) && !focused;
        e.mat.opacity = focused ? 0.88 : dim ? 0.05 : 0.2;
      }

      renderer.render(scene, camera);

      // Project crisp HTML labels
      const w = container.clientWidth || 840;
      const h = container.clientHeight || 470;
      group.updateMatrixWorld();

      coreMesh.getWorldPosition(tempVec).project(camera);
      const coreX = (tempVec.x * 0.5 + 0.5) * w;
      const coreY = (-tempVec.y * 0.5 + 0.5) * h;
      updateLabelPosition({
        id: 'core',
        kind: 'core',
        x: coreX,
        y: coreY,
        visible: tempVec.z < 1,
        depth: tempVec.z,
      });

      projectMeshes.forEach(({ mesh, project }) => {
        mesh.getWorldPosition(tempVec).project(camera);
        let px = (tempVec.x * 0.5 + 0.5) * w;
        let py = (-tempVec.y * 0.5 + 0.5) * h - 24;
        const dx = px - coreX;
        const dy = py - coreY;
        if (Math.abs(dx) < 88 && Math.abs(dy) < 32) {
          py = coreY + (dy >= 0 ? 34 : -34);
          px = Math.max(64, Math.min(w - 64, px));
        }
        updateLabelPosition({
          id: `p-${project.id}`,
          kind: 'project',
          x: px,
          y: py,
          visible: tempVec.z < 1,
          depth: tempVec.z,
        });
      });

      skillMeshes.forEach(({ mesh, skill }) => {
        mesh.getWorldPosition(tempVec).project(camera);
        let sx = (tempVec.x * 0.5 + 0.5) * w;
        let sy = (-tempVec.y * 0.5 + 0.5) * h + 18;
        const dx = sx - coreX;
        const dy = sy - coreY;
        // Keep-out repulsion so inner skill pills never overlap the center REVANTH.OS label
        if (Math.abs(dx) < 80 && Math.abs(dy) < 28) {
          const pushY = dy >= 0 ? 30 : -30;
          sy = coreY + pushY;
          sx = Math.max(48, Math.min(w - 48, sx));
        }
        updateLabelPosition({
          id: `s-${skill.id}`,
          kind: 'skill',
          x: sx,
          y: sy,
          visible: tempVec.z < 1,
          depth: tempVec.z,
        });
      });
    };

    setReady(true);
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      starGeo.dispose();
      starMat.dispose();
      projGeo.dispose();
      flagshipGeo.dispose();
      skillGeo.dispose();
      edges.forEach((e) => {
        e.line.geometry.dispose();
        e.mat.dispose();
      });
      renderer.dispose();
    };
  }, [onWebGLError]);

  const setRef = (key: string) => (el: HTMLButtonElement | HTMLDivElement | null) => {
    if (el) labelRefs.current.set(key, el);
    else labelRefs.current.delete(key);
  };

  return (
    <div className="relative h-[470px] w-full overflow-hidden">
      <div ref={containerRef} className="h-full w-full" aria-hidden="true" />

      {/* Projected crisp HTML labels */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <div
          ref={setRef('core')}
          className="absolute left-0 top-0 rounded-full border border-cyan-500/40 bg-[#07090d]/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 backdrop-blur-sm"
        >
          REVANTH.OS
        </div>

        {SKILLS.map((skill) => {
          const proj = hoveredProjectId ? PROJECTS.find((p) => p.id === hoveredProjectId) : null;
          const active = proj ? proj.skillIds.includes(skill.id) : activeSkillId ? activeSkillId === skill.id : true;
          const selected = activeSkillId === skill.id;
          return (
            <button
              key={skill.id}
              ref={setRef(`s-${skill.id}`)}
              type="button"
              onClick={() => onSelectSkill(selected ? null : skill.id)}
              onMouseEnter={() => onSelectSkill(skill.id)}
              onMouseLeave={() => {
                if (!selected) onSelectSkill(null);
              }}
              className={`pointer-events-auto absolute left-0 top-0 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9.5px] transition-opacity ${
                selected
                  ? 'border-cyan-400 bg-cyan-950/90 text-white shadow-[0_0_16px_rgba(34,211,238,0.45)]'
                  : 'border-slate-700/80 bg-[#090e17]/85 text-slate-300 hover:border-cyan-400/60 hover:text-white'
              } ${active ? 'opacity-95' : 'opacity-20'}`}
            >
              {skill.shortLabel}
            </button>
          );
        })}

        {PROJECTS.map((project) => {
          const active = hoveredProjectId
            ? hoveredProjectId === project.id
            : activeSkillId
              ? project.skillIds.includes(activeSkillId)
              : true;
          const hovered = hoveredProjectId === project.id;
          return (
            <button
              key={project.id}
              ref={setRef(`p-${project.id}`)}
              type="button"
              onClick={() => onSelectProject(project)}
              onMouseEnter={() => onHoverProject(project.id)}
              onMouseLeave={() => onHoverProject(null)}
              className={`pointer-events-auto absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-left backdrop-blur-md transition-all ${
                hovered
                  ? 'border-cyan-400 bg-[#101929]/95 text-white shadow-[0_0_24px_rgba(34,211,238,0.32)]'
                  : project.flagship
                    ? 'border-cyan-500/60 bg-[#0b1220]/90 text-slate-100 hover:border-cyan-300'
                    : 'border-slate-700/85 bg-[#0a0f18]/88 text-slate-200 hover:border-slate-500'
              } ${active ? 'opacity-100' : 'opacity-20'}`}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
              <span className="font-display text-[11px] font-semibold">{project.shortName}</span>
              <span className="font-mono text-[9.5px] text-cyan-300/90">{project.headlineMetric.value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
