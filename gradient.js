/* Moving colour shades behind every page (needs <canvas id="grad"> in the page). */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.getElementById("grad");
  if (!cv) return;
  const gl = cv.getContext("webgl", { antialias:false, alpha:false, powerPreference:"low-power" });
  if (!gl) return;   // the CSS gradient stays as a fallback
  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `
    precision highp float;
    uniform float t; uniform vec2 r;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
      vec2 uv=gl_FragCoord.xy/r; vec2 p=uv; p.x*=r.x/r.y;
      float s=t*.2;
      float a=sin(p.x*1.5+s+sin(p.y*2.3-s*.8)*1.3);
      float b=sin(p.y*1.2-s*.7+sin(p.x*1.9+s*.6)*1.5);
      float c=sin((p.x+p.y)*.9+s*.5);
      float f=clamp((a+b)*.22+c*.12+.22,0.,1.);
      vec3 deep=vec3(.039,.078,.2), navy=vec3(.09,.157,.369), coral=vec3(1.,.42,.341), cream=vec3(.953,.922,.855);
      vec3 col=mix(deep,navy,smoothstep(.1,.45,f));
      col=mix(col,coral,smoothstep(.6,.85,f));
      col=mix(col,cream,smoothstep(.86,1.,f)*.6);
      col+=(h(gl_FragCoord.xy)-.5)/255.;
      gl_FragColor=vec4(col,1.);
    }`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uT = gl.getUniformLocation(pr,"t"), uR = gl.getUniformLocation(pr,"r");
  function size(){ cv.width = Math.round(innerWidth*.5); cv.height = Math.round(innerHeight*.5); gl.viewport(0,0,cv.width,cv.height); }
  size(); addEventListener("resize", size);
  // keep the animation continuous between pages
  const t0 = performance.now() - (Date.now() % 600000);
  function draw(){
    gl.uniform1f(uT, reduce ? 4 : (performance.now()-t0)/1000);
    gl.uniform2f(uR, cv.width, cv.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce && !document.hidden) requestAnimationFrame(draw);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !reduce) requestAnimationFrame(draw); });
  draw();
})();
