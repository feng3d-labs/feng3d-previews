function r(o){const n=o.constructor,t=new n;return t.toGLSL=()=>`floor(${o.toGLSL()})`,t.toWGSL=()=>`floor(${o.toWGSL()})`,t.dependencies=[o],t}export{r as f};
