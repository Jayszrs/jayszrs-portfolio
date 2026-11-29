const vertexSource = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  attribute vec3 aCloth;
  uniform vec2 uSize;
  uniform vec2 uCenter;
  varying vec3 vNormal;
  varying vec3 vCloth;
  void main() {
    float depth = 1.0 - aPosition.z / 950.0;
    vec2 pixel = uCenter + (aPosition.xy - uCenter) / depth;
    vec2 clip = pixel / uSize * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, -aPosition.z / 120.0, 1.0);
    vNormal = aNormal;
    vCloth = aCloth;
  }
`;

const fragmentSource = `
  precision mediump float;
  varying vec3 vNormal;
  varying vec3 vCloth;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 key = normalize(vec3(-0.38, -0.54, 0.75));
    vec3 rim = normalize(vec3(0.81, 0.12, 0.57));
    float diffuse = max(dot(normal, key), 0.0);
    float edge = max(dot(normal, rim), 0.0);
    float gloss = pow(max(dot(normal, normalize(key + vec3(0.0, 0.0, 1.0))), 0.0), 19.0);
    float across = vCloth.x;
    float along = vCloth.y;
    float weave = sin(across * 2.9) * sin(along * 3.2);
    float ribs = 0.5 + 0.5 * sin(along * 3.1 + sin(across * 2.8) * 0.72);
    float selvage = 1.0 - smoothstep(0.30, 1.15, min(across, 18.0 - across));
    float stitching = smoothstep(.8, 1.12, min(across, 18.0 - across))
      * (1.0 - smoothstep(1.36, 1.72, min(across, 18.0 - across)));
    vec3 outside = vec3(0.96, 0.32, 0.11);
    vec3 inside = vec3(0.29, 0.12, 0.075);
    vec3 cloth = mix(inside, outside, vCloth.z);
    cloth *= 0.30 + 0.59 * diffuse + 0.25 * edge;
    cloth *= 0.94 + 0.048 * weave + 0.055 * ribs;
    cloth = mix(cloth, cloth * 0.58 + vec3(0.14, 0.038, 0.013), selvage * 0.68);
    cloth += stitching * (0.04 + ribs * 0.12) * vec3(.95, .42, .25) * vCloth.z;
    cloth += gloss * vec3(0.15, 0.077, 0.044) * (0.50 + 0.50 * ribs);
    gl_FragColor = vec4(cloth, 1.0);
  }
`;

const topPadding = 72;
const subdivisions = 4;
const capSegments = 20;
const thickness = 1.25;

const unit = (x, y, z) => {
  const length = Math.hypot(x, y, z) || 1;
  return [x / length, y / length, z / length];
};
const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];

function curve(points, index, t, key) {
  const before = points[Math.max(0, index - 1)][key];
  const start = points[index][key];
  const end = points[index + 1][key];
  const after = points[Math.min(points.length - 1, index + 2)][key];
  return start + .5 * t * (
    end - before + t * (2 * before - 5 * start + 4 * end - after + t * (3 * start - before - 3 * end + after))
  );
}

function strand(points, direction, view, tilt) {
  const segments = (points.length - 1) * subdivisions;
  return Array.from({ length: segments + 1 }, (_, sample) => {
    const index = Math.min(points.length - 2, Math.floor(sample / subdivisions));
    const t = (sample - index * subdivisions) / subdivisions;
    const progress = sample / segments;
    const taper = Math.min(1, (1 - progress) / .18);
    const bend = Math.sin(Math.PI * progress);
    const twist = direction === -1 ? .87 + .47 * bend : .3 + .36 * bend;
    const drape = -12 * (1 - progress) ** 1.4 + (direction === -1 ? -8 : 3) * bend;
    return {
      x: view.x + (curve(points, index, t, "x") + drape) * view.scale,
      y: topPadding + view.y + curve(points, index, t, "y") * view.scale,
      z: direction * (19 * (1 - progress) ** .7 + 6 * bend) * view.scale,
      width: (9 + 9 * taper) * view.scale,
      turn: twist + tilt * bend / 23,
      outside: direction === 1 ? 1 : .70,
    };
  });
}

function connect(left, right, halfOpening) {
  return Array.from({ length: capSegments - 1 }, (_, index) => {
    const t = (index + 1) / capSegments;
    const rest = 1 - t;
    const easing = t * t * (3 - 2 * t);
    return {
      x: left.x + (right.x - left.x) * easing,
      y: left.y - 3 * halfOpening * t * rest * (1.35 * rest + 1.22 * t),
      z: left.z + (right.z - left.z) * easing + 5 * Math.sin(Math.PI * t),
      width: left.width + (right.width - left.width) * easing,
      turn: left.turn + (right.turn - left.turn) * easing - .38 * Math.sin(Math.PI * t),
      outside: left.outside + (right.outside - left.outside) * easing,
    };
  });
}

function makeRings(centers, scale) {
  let length = 0;
  return centers.map((center, index) => {
    const first = centers[Math.max(0, index - 1)];
    const last = centers[Math.min(centers.length - 1, index + 1)];
    length += Math.hypot(center.x - first.x, center.y - first.y, center.z - first.z) / scale;
    const tangent = unit(last.x - first.x, last.y - first.y, last.z - first.z);
    const side = unit(tangent[1], -tangent[0], 0);
    const up = cross(side, tangent);
    const across = side.map((value, axis) => value * Math.cos(center.turn) + up[axis] * Math.sin(center.turn));
    const face = cross(across, tangent);
    const corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([edge, surface]) =>
      [center.x, center.y, center.z].map((value, axis) =>
        value + edge * center.width * .5 * across[axis] + surface * thickness * .5 * scale * face[axis]
      )
    );
    return {
      corners,
      normals: [face, across, face.map(n => -n), across.map(n => -n)],
      length,
      outside: center.outside,
    };
  });
}

function panelVertices(rings, vertices) {
  let offset = 0;
  for (let i = 1; i < rings.length; i++) {
    for (let face = 0; face < 4; face++) {
      const next = (face + 1) % 4;
      for (let vertex = 0; vertex < 6; vertex++) {
        const ring = rings[vertex === 0 || vertex === 3 || vertex === 5 ? i - 1 : i];
        const corner = vertex < 2 || vertex === 3 ? face : next;
        const across = corner === 0 || corner === 3 ? 0 : 18;
        const outside = face === 0 ? ring.outside : face === 2 ? .12 : .45;
        vertices.set(ring.corners[corner], offset);
        vertices.set(ring.normals[face], offset + 3);
        vertices[offset + 6] = across;
        vertices[offset + 7] = ring.length;
        vertices[offset + 8] = outside;
        offset += 9;
      }
    }
  }
  return offset / 9;
}

export function createLanyardFabric(canvas) {
  let gl;
  try {
    gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  } catch {
    return null;
  }
  if (!gl) return null;
  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const buffer = gl.createBuffer();
  let vertices = new Float32Array(0);
  const sizeLocation = gl.getUniformLocation(program, "uSize");
  const centerLocation = gl.getUniformLocation(program, "uCenter");

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  ["aPosition", "aNormal", "aCloth"].forEach((name, index) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 3, gl.FLOAT, false, 36, index * 12);
  });
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  return {
    resize(width, height) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round((height + topPadding) * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(sizeLocation, width, height + topPadding);
      gl.uniform2f(centerLocation, width / 2, topPadding);
    },
    draw(leftPoints, rightPoints, halfOpening, view, tilt) {
      if (gl.isContextLost()) return false;
      const left = strand(leftPoints, -1, view, tilt);
      const right = strand(rightPoints, 1, view, tilt);
      const cap = connect(left[0], right[0], halfOpening);
      const rings = makeRings(left.reverse().concat(cap, right), view.scale);
      const required = (rings.length - 1) * 4 * 6 * 9;
      if (vertices.length !== required) {
        vertices = new Float32Array(required);
        gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
      }
      const count = panelVertices(rings, vertices);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
      gl.drawArrays(gl.TRIANGLES, 0, count);
      return true;
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
