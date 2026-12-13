import {Color,MeshStandardMaterial} from 'three';

export function sportShoeMaterial(original){
  const shoe=new MeshStandardMaterial({
    name:'Sport shoes · slate mesh and rubber',roughness:.84,side:original.side,
  });
  shoe.customProgramCacheKey=()=> 'sam-sport-shoe';
  shoe.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{
      shoeMesh:{value:new Color(0x354659)},shoeOverlay:{value:new Color(0x202d3b)},
      shoeAccent:{value:new Color(0x53b8bc)},shoeFoam:{value:new Color(0xe1e5df)},
      shoeRubber:{value:new Color(0x212933)},shoeLace:{value:new Color(0xbecad3)},
    });
    shader.vertexShader='varying vec3 vShoeBind;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nvShoeBind=position;');
    // The Sam mesh contains both feet. Mirror the panels in its bind pose so
    // every detail follows the same skin weights as the original shoes.
    shader.fragmentShader=`varying vec3 vShoeBind;
      uniform vec3 shoeMesh,shoeOverlay,shoeAccent,shoeFoam,shoeRubber,shoeLace;
      float shoeBand(float value,float low,float high,float edge){
        return smoothstep(low-edge,low+edge,value)*(1.0-smoothstep(high-edge,high+edge,value));
      }
      `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      float z=vShoeBind.z;
      float y=vShoeBind.y;
      float across=abs(vShoeBind.x)-mix(.204,.198,smoothstep(.04,.19,z));
      float side=abs(across);
      float turnedUp=.007*smoothstep(.157,.211,z)+.004*(1.0-smoothstep(-.060,-.020,z));
      float meshWeave=sin(across*1750.0+z*730.0)*sin(z*1700.0-across*670.0);
      vec3 upper=shoeMesh*(1.0+.16*meshWeave);
      float toe=smoothstep(.155,.163,z+.65*side);
      float heel=1.0-smoothstep(-.027,-.021,z);
      float eyestay=(1.0-smoothstep(.023,.027,side))*shoeBand(z,.021,.126,.005)*smoothstep(.051,.062,y);
      upper=mix(upper,shoeOverlay,max(max(toe,heel),eyestay));
      float stripe=smoothstep(.022,.033,side)*shoeBand(z,.016,.125,.008)*
        shoeBand(y+.18*z,.047,.057,.002);
      upper=mix(upper,shoeAccent,stripe);
      float lace=shoeBand(z,.047,.112,.0015)*(1.0-smoothstep(.019,.023,side))*smoothstep(.063,.070,y)*
        (1.0-smoothstep(.095,.18,abs(fract((z+.17*side)/.014)-.5)));
      upper=mix(upper,shoeLace,lace);
      float soleHeight=y-turnedUp;
      vec3 sole=mix(shoeRubber,shoeFoam,smoothstep(.010,.014,soleHeight));
      sole*=1.0-.11*shoeBand(soleHeight,.019,.021,.001);
      diffuseColor.rgb*=mix(sole,upper,smoothstep(.028,.031,soleHeight));
      `);
  };
  return shoe;
}
