// Two half-float textures store height and vertical velocity. Only the
// lighting is composited over the site, so text and photos stay sharp.
export function createWater(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { antialias:false, depth:false, premultipliedAlpha:false })
  if (!gl?.getExtension('EXT_color_buffer_float')) return null

  function shader(kind: number, source: string) {
    const s = gl.createShader(kind)
    gl.shaderSource(s, '#version 300 es\nprecision highp float;\n'+source)
    gl.compileShader(s)
    return s
  }
  const vertex = shader(gl.VERTEX_SHADER, `
    out vec2 uv;
    void main(){
      uv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
      gl_Position = vec4(uv*2.-1.,0.,1.);
    }`)
  function program(source: string) {
    const p = gl.createProgram()
    const fragment = shader(gl.FRAGMENT_SHADER,`
      in vec2 uv;
      uniform highp sampler2D field;
      out vec4 color;
      float heightAt(vec2 offset){
        return texture(field,uv+offset/vec2(textureSize(field,0))).x;
      }
      `+source)
    gl.attachShader(p,vertex)
    gl.attachShader(p,fragment)
    gl.linkProgram(p)
    gl.deleteShader(fragment)
    return p
  }
  const update = program(`
    uniform vec4 line;
    uniform vec2 screen;
    uniform float pressure;
    void main(){
      vec2 h = texture(field,uv).rg;
      float curvature = heightAt(vec2(1,0))+heightAt(vec2(-1,0))
                      + heightAt(vec2(0,1))+heightAt(vec2(0,-1))-4.*h.x;
      vec2 edge = min(uv,1.-uv)*screen;
      float damping = mix(.66,.956,smoothstep(0.,32.,min(edge.x,edge.y)));
      float velocity = (h.y+.35*curvature-.002*h.x)*damping;
      if(pressure>0.){
        vec2 delta = line.zw-line.xy;
        vec2 q = uv*screen-line.xy;
        q -= delta*clamp(dot(q,delta)/max(dot(delta,delta),.01),0.,1.);
        float width = 7.+pressure*7.;
        velocity -= pressure*exp(-dot(q,q)/(width*width));
      }
      color = vec4(h.x+velocity,velocity,0.,1.);
    }`)
  const render = program(`
    uniform float fade;
    void main(){
      vec2 gradient = vec2(heightAt(vec2(1,0))-heightAt(vec2(-1,0)),
                           heightAt(vec2(0,1))-heightAt(vec2(0,-1)));
      vec3 n = normalize(vec3(-gradient,1.));
      vec3 ray = refract(vec3(0.,0.,-1.),n,.75);
      float light = dot(ray.xy,vec2(-.6,.8));
      float glint = smoothstep(.01,.16,light);
      float opacity = min(.105,abs(light)*.92+dot(ray.xy,ray.xy)*.35);
      color = vec4(mix(vec3(.075,.20,.38),vec3(1.),glint),opacity*fade);
    }`)
  gl.deleteShader(vertex)
  if (![update,render].every(p=>gl.getProgramParameter(p,gl.LINK_STATUS))) return null
  const line = gl.getUniformLocation(update,'line')
  const screen = gl.getUniformLocation(update,'screen')
  const pressure = gl.getUniformLocation(update,'pressure')
  const fade = gl.getUniformLocation(render,'fade')
  const buffers = [0,1].map(()=>({tex:gl.createTexture(), fbo:gl.createFramebuffer()}))
  let index = 0, w = 0, h = 0

  function pass(p: WebGLProgram, target: WebGLFramebuffer | null, width: number, height: number) {
    gl.bindFramebuffer(gl.FRAMEBUFFER,target)
    gl.viewport(0,0,width,height)
    gl.useProgram(p)
    gl.bindTexture(gl.TEXTURE_2D,buffers[index].tex)
  }
  return {
    reset() {
      const scale = Math.min(.32,900/Math.max(innerWidth,innerHeight))
      w = Math.ceil(innerWidth*scale)
      h = Math.ceil(innerHeight*scale)
      canvas.width = innerWidth
      canvas.height = innerHeight
      for (const {tex,fbo} of buffers) {
        gl.bindTexture(gl.TEXTURE_2D,tex)
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
        for (const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])
          gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE)
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,w,h,0,gl.RG,gl.HALF_FLOAT,null)
        gl.bindFramebuffer(gl.FRAMEBUFFER,fbo)
        gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
        gl.clear(gl.COLOR_BUFFER_BIT)
      }
    },
    step(a: number[], b: number[], strength: number) {
      pass(update,buffers[1-index].fbo,w,h)
      gl.uniform2f(screen,innerWidth,innerHeight)
      gl.uniform1f(pressure,strength)
      if (strength) gl.uniform4f(line,a[0],a[1],b[0],b[1])
      gl.drawArrays(gl.TRIANGLES,0,3)
      index = 1-index
    },
    paint(alpha: number) {
      pass(render,null,canvas.width,canvas.height)
      gl.uniform1f(fade,alpha)
      gl.drawArrays(gl.TRIANGLES,0,3)
    },
  }
}
