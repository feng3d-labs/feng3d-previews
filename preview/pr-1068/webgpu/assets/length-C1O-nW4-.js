import{G as n}from"./WebGPU-DYxet6HF.js";function l(e){const t=new n;return t.toGLSL=()=>`length(${e.toGLSL()})`,t.toWGSL=()=>`length(${e.toWGSL()})`,t.dependencies=[e],t}export{l};
