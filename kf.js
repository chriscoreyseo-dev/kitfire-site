'use strict';
// Shared by every KitFire page: the phone menu and the point-built flame (S727).
(() => {
  const toggle = document.querySelector('.menu-toggle'), nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    const set = open => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); toggle.focus(); } });
  }

  const VERT = `
attribute vec4 s; uniform float T,A,D; uniform vec2 M; varying vec4 c;
const float PI=3.14159265;
float body(float t){return 2.02*pow(t+.006,.56)*pow(1.-t,1.5);}
void main(){
  float inner=step(.74,s.w);
  float t=fract(s.y+T*mix(.055,.085,inner)*(.82+.36*s.z));
  float h=mix(2.5,1.3,inner);
  float r=body(t)*mix(1.,.5,inner);
  r*=1.+(.06+.2*t)*sin(s.x*3.+t*8.-T*1.9)+.05*sin(s.x*5.-t*13.-T*2.6);
  float a=s.x+t*1.55+T*.13+M.x*.5;
  vec3 p=vec3(cos(a)*r,t*h-1.2,sin(a)*r);
  float sway=t*t;
  p.x+=t*(.34*sin(t*5.2-T*1.15)+.10*sin(t*9.-T*2.4))+.16*sway+M.x*.16*sway;
  p.z+=sway*.14*cos(T*.75+t*2.2);
  float tilt=.2+M.y*.12, cs=cos(tilt), sn=sin(tilt);
  p=vec3(p.x,p.y*cs-p.z*sn,p.y*sn+p.z*cs);
  float z=4.3-p.z;
  gl_Position=vec4(p.x*2.7/(z*A),p.y*2.7/z,0.,1.);
  float near=smoothstep(-1.,1.,p.z);
  gl_PointSize=D*(1.25+1.95*near)*(.7+.6*s.z)*(4.3/z);
  // Each point is either burner blue or ember. Blue gives way with height, so the two never mix to grey.
  float hot=step(s.z,smoothstep(.07,.46,t+.05*sin(s.x*3.+T)));
  hot*=1.-inner*step(t,.3);
  vec3 blue=mix(vec3(.09,.28,.90),vec3(.16,.52,1.),s.w);
  vec3 ember=mix(vec3(.90,.20,.0),vec3(1.,.55,.10),clamp(t*.9+s.w*.35-.2,0.,1.));
  float alpha=(.24+.72*near)*smoothstep(0.,.045,t)*(1.-smoothstep(.86,1.,t));
  c=vec4(mix(blue,ember,hot),alpha);
}`;
  const FRAG = `precision mediump float; varying vec4 c;
void main(){float d=length(gl_PointCoord-.5); float a=c.a*(1.-smoothstep(.36,.5,d)); if(a<.01)discard; gl_FragColor=vec4(c.rgb*a,a);}`;

  function light(box) {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) { box.remove(); return null; }
    const shader = (type, src) => { const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, 'precision highp float;' + VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { box.remove(); return null; }
    gl.useProgram(prog);
    box.append(canvas);
    const small = innerWidth < 860, strands = small ? 64 : 92, per = small ? 92 : 150, data = new Float32Array(strands * per * 4);
    let i = 0;
    for (let a = 0; a < strands; a++) for (let b = 0; b < per; b++) {
      data[i++] = a / strands * Math.PI * 2; data[i++] = (b + Math.random() * .5) / per;
      data[i++] = Math.random(); data[i++] = Math.random();
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(gl.getAttribLocation(prog, 's'));
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 's'), 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const u = n => gl.getUniformLocation(prog, n), uT = u('T'), uA = u('A'), uD = u('D'), uM = u('M');
    let w = 0, h = 0, dpr = 1, clock = 6, last = 0, raf = 0, seen = true, paused = false, mx = 0, my = 0, tx = 0, ty = 0;
    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uT, clock); gl.uniform1f(uA, w / h); gl.uniform1f(uD, dpr * Math.max(.62, h / 800)); gl.uniform2f(uM, mx, my);
      gl.drawArrays(gl.POINTS, 0, strands * per);
    };
    const tick = now => {
      raf = 0; clock += Math.min(.05, (now - last) / 1000 || 0); last = now;
      mx += (tx - mx) * .05; my += (ty - my) * .05; draw(); run();
    };
    const run = () => { if (!raf && seen && !paused && !document.hidden) raf = requestAnimationFrame(tick); };
    new ResizeObserver(() => {
      w = box.clientWidth; h = box.clientHeight; if (!w || !h) return;
      dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = w * dpr; canvas.height = h * dpr; draw();
    }).observe(box);
    new IntersectionObserver(e => { seen = e[0].isIntersecting; last = performance.now(); run(); }).observe(box);
    document.addEventListener('visibilitychange', () => { last = performance.now(); run(); });
    addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
    return p => { paused = p; last = performance.now(); run(); };
  }
  const controls = [...document.querySelectorAll('.flame')].map(light).filter(Boolean);
  const pause = document.querySelector('.motion');
  if (pause) {
    pause.hidden = !controls.length;
    pause.addEventListener('click', () => {
      const p = document.body.classList.toggle('paused');
      controls.forEach(f => f(p)); pause.textContent = p ? 'Play motion' : 'Pause motion';
    });
  }
})();
