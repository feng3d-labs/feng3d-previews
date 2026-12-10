import"../../../modulepreload-polyfill-B5Qt9EMX.js";import{W as l}from"../../../WebGPU-BjyBB4Qu.js";import{g as c}from"../../../fullscreenTexturedQuad.tsl-C1mNYdfw.js";import"../../../var-DfRmxrBn.js";const u=`@group(0) @binding(1) var mySampler: sampler;
@group(0) @binding(2) var myTexture: texture_external;

@fragment
fn main(@location(0) fragUV: vec2<f32>) -> @location(0) vec4<f32> {
    return textureSampleBaseClampToEdge(myTexture, mySampler, fragUV);
}
`,d=async t=>{const e=document.createElement("video");e.loop=!0,e.autoplay=!0,e.muted=!0,e.src=new URL("../../../assets/video/pano.webm",import.meta.url).toString(),await e.play();const a=window.devicePixelRatio||1;t.width=t.clientWidth*a,t.height=t.clientHeight*a;const i=await new l().init(),n={magFilter:"linear",minFilter:"linear"},o={colorAttachments:[{view:{texture:{context:{canvasId:t.id}}},clearValue:[0,0,0,1]}]},m={pipeline:{vertex:{code:c()},fragment:{code:u}},bindingResources:{mySampler:n,myTexture:{source:e}},draw:{__type__:"DrawVertex",vertexCount:6}},s={commandEncoders:[{passEncoders:[{descriptor:o,renderPassObjects:[m]}]}]};function r(){i.submit(s),"requestVideoFrameCallback"in e?e.requestVideoFrameCallback(r):requestAnimationFrame(r)}"requestVideoFrameCallback"in e?e.requestVideoFrameCallback(r):requestAnimationFrame(r)},p=document.getElementById("webgpu");d(p);
