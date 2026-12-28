import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PROJECTS } from '../data/projects';
import { SKILLS } from '../data/skills';
import type { Project, SkillNode } from '../types';

interface LightTopology3DProps {
  activeSkillId: string | null;
  hoveredProjectId: string | null;
  onSelectProject: (project: Project) => void;
  onHoverProject: (id: string | null) => void;
  onSelectSkill: (skillId: string | null) => void;
  onWebGLError: () => void;
}

export function LightTopology3D({
  activeSkillId,
  hoveredProjectId,
  onSelectProject,
  onHoverProject,
  onSelectSkill,
  onWebGLError,
}: LightTopology3DProps) {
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

    const width = container.clientWidth || 880;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.8, 9.6);

    const group = new THREE.Group();
    scene.add(group);

    // Soft editorial lighting on white canvas
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(5, 8, 6);
    scene.add(key);

    // Clean architectural guide rings (subtle monochrome)
    const ringOuter = new THREE.Mesh(
      new THREE.TorusGeometry(3.6, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({ color: 0x1c1d20, transparent: true, opacity: 0.12 })
    );
    ringOuter.rotation.x = Math.PI / 2.25;
    ringOuter.rotation.y = 0.2;
    group.add(ringOuter);

    const ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.007, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x455ce9, transparent: true, opacity: 0.18 })
    );
    ringInner.rotation.x = Math.PI / 1.8;
    ringInner.rotation.y = -0.35;
    group.add(ringInner);

    // Center charcoal architectural sphere
    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.34, 1),
      new THREE.MeshStandardMaterial({ color: 0x1c1d20, metalness: 0.15, roughness: 0.35 })
    );
    group.add(coreMesh);

    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.49, 1),
      new THREE.MeshBasicMaterial({ color: 0x1c1d20, wireframe: true, transparent: true, opacity: 0.16 })
    );
    group.add(coreWire);

    // Nodes
    const projectMeshes = new Map<string, { mesh: THREE.Mesh; project: Project }>();
    const skillMeshes = new Map<string, { mesh: THREE.Mesh; skill: SkillNode }>();
    const projGeo = new THREE.SphereGeometry(0.2, 24, 24);
    const flagshipGeo = new THREE.SphereGeometry(0.27, 28, 28);
    const skillGeo = new THREE.OctahedronGeometry(0.11, 0);

    for (const p of PROJECTS) {
      const mat = new THREE.MeshStandardMaterial({
        color: p.flagship ? 0x455ce9 : 0x1c1d20,
        metalness: 0.1,
        roughness: 0.4,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(p.flagship ? flagshipGeo : projGeo, mat);
      mesh.position.set(...p.orbitPosition);
      group.add(mesh);
      projectMeshes.set(p.id, { mesh, project: p });
    }

    for (const s of SKILLS) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x666970,
        metalness: 0.05,
        roughness: 0.5,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(skillGeo, mat);
      mesh.position.set(...s.orbitPosition);
      group.add(mesh);
      skillMeshes.set(s.id, { mesh, skill: s });
    }

    // Minimalist hairline edges
    interface EdgeEntry {
      line: THREE.Line;
      mat: THREE.LineBasicMaterial;
      projectId: string;
      skillId: string;
    }
    const edges: EdgeEntry[] = [];
    for (const p of PROJECTS) {
      const pm = projectMeshes.get(p.id)!;
      for (const sid of p.skillIds) {
        const sm = skillMeshes.get(sid);
        if (!sm) continue;
        const geo = new THREE.BufferGeometry().setFromPoints([pm.mesh.position, sm.mesh.position]);
        const mat = new THREE.LineBasicMaterial({ color: 0x1c1d20, transparent: true, opacity: 0.11 });
        const line = new THREE.Line(geo, mat);
        group.add(line);
        edges.push({ line, mat, projectId: p.id, skillId: sid });
      }
    }

    // Drag to orbit
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -0.18;
    let targetRotX = 0.08;
    let isHovered = false;

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.style.touchAction = 'none';
    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - lastX) * 0.0065;
      targetRotX = Math.max(-0.55, Math.min(0.6, targetRotX + (e.clientY - lastY) * 0.005));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };
    const onEnter = () => {
      isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
      isDragging = false;
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    container.addEventListener('pointerenter', onEnter);
    container.addEventListener('pointerleave', onLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 880;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.position.z = w < 560 ? 11.4 : 9.6;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    onResize();
    window.addEventListener('resize', onResize);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    let rafId = 0;
    const tempVec = new THREE.Vector3();

    const place = (id: string, x: number, y: number, depth: number) => {
      const el = labelRefs.current.get(id);
      if (!el) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      el.style.zIndex = String(id === 'core' ? 45 : Math.round((1 - depth) * 38));
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isDragging && !isHovered && !activeSkillRef.current && !hoveredProjRef.current) {
        targetRotY += 0.0016;
      }
      group.rotation.y += (targetRotY - group.rotation.y) * 0.06;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.06;
      coreWire.rotation.y -= 0.004;

      const sId = activeSkillRef.current;
      const pId = hoveredProjRef.current;

      projectMeshes.forEach(({ mesh, project }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const active = pId ? project.id === pId : sId ? project.skillIds.includes(sId) : true;
        mat.opacity = active ? 1 : 0.16;
        mat.color.setHex(pId === project.id || project.flagship ? 0x455ce9 : 0x1c1d20);
        mesh.scale.setScalar(pId === project.id ? 1.3 : active ? 1 : 0.78);
      });

      skillMeshes.forEach(({ mesh, skill }) => {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        const proj = pId ? PROJECTS.find((x) => x.id === pId) : null;
        const active = proj ? proj.skillIds.includes(skill.id) : sId ? skill.id === sId : true;
        mat.opacity = active ? 0.95 : 0.14;
        mat.color.setHex(sId === skill.id || Boolean(proj && active) ? 0x455ce9 : 0x666970);
        mesh.scale.setScalar(sId === skill.id ? 1.35 : active ? 1 : 0.72);
      });

      for (const e of edges) {
        const focused = (pId && e.projectId === pId) || (sId && e.skillId === sId);
        const dim = Boolean(pId || sId) && !focused;
        e.mat.color.setHex(focused ? 0x455ce9 : 0x1c1d20);
        e.mat.opacity = focused ? 0.78 : dim ? 0.03 : 0.12;
      }

      renderer.render(scene, camera);

      const w = container.clientWidth || 880;
      const h = container.clientHeight || 480;
      group.updateMatrixWorld();

      coreMesh.getWorldPosition(tempVec).project(camera);
      const cx = (tempVec.x * 0.5 + 0.5) * w;
      const cy = (-tempVec.y * 0.5 + 0.5) * h;
      place('core', cx, cy, tempVec.z);

      projectMeshes.forEach(({ mesh, project }) => {
        mesh.getWorldPosition(tempVec).project(camera);
        let px = (tempVec.x * 0.5 + 0.5) * w;
        let py = (-tempVec.y * 0.5 + 0.5) * h - 22;
        if (Math.abs(px - cx) < 82 && Math.abs(py - cy) < 30) {
          py = cy + (py >= cy ? 34 : -34);
        }
        place(`p-${project.id}`, px, py, tempVec.z);
      });

      skillMeshes.forEach(({ mesh, skill }) => {
        mesh.getWorldPosition(tempVec).project(camera);
        let sx = (tempVec.x * 0.5 + 0.5) * w;
        let sy = (-tempVec.y * 0.5 + 0.5) * h + 18;
        if (Math.abs(sx - cx) < 76 && Math.abs(sy - cy) < 28) {
          sy = cy + (sy >= cy ? 32 : -32);
        }
        place(`s-${skill.id}`, sx, sy, tempVec.z);
      });
    };

    setReady(true);
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointerenter', onEnter);
      container.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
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
    <div className="relative h-[480px] w-full overflow-hidden">
      <div ref={containerRef} className="h-full w-full" aria-hidden="true" />
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}>
        <div
          ref={setRef('core')}
          className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#1c1d20] font-display text-[11px] font-bold text-white shadow-sm"
        >
          RP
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
              className={`pointer-events-auto absolute left-0 top-0 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-opacity ${
                selected
                  ? 'border-[#455ce9] bg-[#455ce9] text-white'
                  : 'border-[#1c1d20]/15 bg-[#f7f7f5]/95 text-[#1c1d20] hover:border-[#455ce9] hover:text-[#455ce9]'
              } ${active ? 'opacity-100' : 'opacity-15'}`}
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
              className={`pointer-events-auto absolute left-0 top-0 flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-left shadow-sm transition-all ${
                hovered
                  ? 'border-[#1c1d20] bg-[#1c1d20] text-white'
                  : project.flagship
                    ? 'border-[#455ce9]/55 bg-white text-[#1c1d20] hover:border-[#455ce9]'
                    : 'border-[#1c1d20]/16 bg-white/95 text-[#1c1d20] hover:border-[#1c1d20]'
              } ${active ? 'opacity-100' : 'opacity-15'}`}
            >
              <span className="font-display text-[11.5px] font-semibold">{project.shortName}</span>
              <span className={`font-mono text-[10px] ${hovered ? 'text-white/75' : 'text-[#455ce9]'}`}>
                {project.headlineMetric.value}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
