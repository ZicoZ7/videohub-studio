import {Color,ShaderMaterial,Vector2,Vector3,Vector4} from 'three';

const finishes={
  matte:[.08,2.3,.014],
  cloth:[.52,1.85,.008],
  knit:[.60,1.22,.009],
  denim:[.58,1.56,.009],
  skin:[.25,2.15,.006],
  rubber:[.20,3.75,.012],
  leather:[.29,2.9,.028],
  hair:[.43,1.67,.011],
  fur:[.24,2.9,.033],
  feather:[.21,2.3,.043],
  metal:[.05,4.5,.22],
};

const vertexShader=`
varying vec3 normalView;
varying vec3 viewPoint;
varying vec3 surfacePoint;
varying vec2 detailUV;
void main(){
  normalView=normalMatrix*normal;
  surfacePoint=position;
  detailUV=uv;
  vec4 point=modelViewMatrix*vec4(position,1.);
  viewPoint=point.xyz;
  gl_Position=projectionMatrix*point;
}`;

const fragmentShader=`
uniform vec3 base;
uniform sampler2D drawing;
uniform bool painted;
uniform vec3 finish;
uniform bool fabric;
uniform int materialKind;
uniform int skinRegion;
uniform float skinMicroDetail;
uniform vec2 faceSize;
uniform vec4 affect;
uniform float exertion;
uniform float wetTime;
uniform vec3 lightTint;
uniform float lightStrength;
uniform vec3 keyVector;
varying vec3 normalView;
varying vec3 viewPoint;
varying vec3 surfacePoint;
varying vec2 detailUV;

float hash(vec3 q){
  q=fract(q*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float grain(vec3 point){
  vec3 i=floor(point), f=fract(point);
  vec3 w=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),w.x),
                 mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),w.x),w.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),w.x),
                 mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),w.x),w.y),w.z);
}
vec3 reliefNormal(vec3 n,float relief) {
  vec3 dx=dFdx(viewPoint),dy=dFdy(viewPoint);
  vec3 sx=cross(dy,n),sy=cross(n,dx);
  float det=dot(dx,sx);
  return normalize(max(abs(det),.000001)*n-sign(det)*(dFdx(relief)*sx+dFdy(relief)*sy));
}
float fadeSpot(vec2 point,vec2 center,vec2 size){
  vec2 delta=(point-center)/size;
  return exp(-dot(delta,delta));
}
vec2 sweatBead(vec2 p,vec2 contact,float size){
  vec2 delta=(p-contact)/vec2(size,size*1.49);
  float form=1.-smoothstep(.39,1.10,length(delta));
  float gleam=fadeSpot(delta,vec2(-.22,.35),vec2(.34,.30))*form;
  return vec2(form,gleam);
}
void main(){
  vec3 n=normalize(normalView);
  vec3 p=surfacePoint;
  vec3 color=base;
  float pigment=0.;
  if(painted){
    vec4 detail=texture2D(drawing,detailUV);
    color=mix(base,detail.rgb,detail.a);
    pigment=detail.a;
  }
  vec3 frequency=p*finish.y;
  vec3 pixel=fwidth(frequency);
  float detailWeight=1.-smoothstep(.37,1.12,max(pixel.x,max(pixel.y,pixel.z)));
  float twill=(p.x+p.z)*3.55+p.y*(materialKind==3?1.48:.36);
  float fiber=p.y*(materialKind==2?2.6:4.8);
  float weave=cos(twill)*cos(fiber+.18*sin(twill));
  float clothWeight=1.-smoothstep(1.5,4.5,max(fwidth(twill),fwidth(fiber)));
  float azimuth=atan(p.x,p.z+3.);
  float strands=sin(47.*azimuth+.088*p.y+1.25*sin(4.*azimuth+p.y*.092)+.69*sin(13.*azimuth-p.y*.035));
  float pore=grain(frequency)-.5;
  float grainFine=pore*.45*skinMicroDetail;
  float broad=(grain(p*.105)-.5)*.33+(grain(p*.32)-.5)*.27*mix(1.,skinMicroDetail,.64);
  float relief=.06*pore*detailWeight*skinMicroDetail;
  float sheen=0.;
  vec2 droplets=vec2(0.);
  if(skinRegion==1) {
    vec2 face=vec2(abs(p.x)/faceSize.x,p.y);
    float front=smoothstep(-1.,faceSize.y*.61,p.z);
    float cheek=fadeSpot(face,vec2(.57,202.),vec2(.31,9.1));
    float nose=fadeSpot(face,vec2(.03,204.),vec2(.26,7.8));
    float brow=fadeSpot(face,vec2(.44,221.8),vec2(.64,7.1));
    float lids=fadeSpot(face,vec2(.45,206.4),vec2(.29,4.0));
    float mask=front*(1.-pigment*.94);
    float warmth=affect.x*(cheek*.59+nose*.47+brow*.34)+affect.y*(cheek*.43+nose*.09);
    color=mix(color,vec3(.74,.19,.145),clamp(warmth*mask,0.,.72));
    color=mix(color,vec3(.52,.64,.69),affect.z*mask*(.29+.33*cheek+.13*lids));
    color=mix(color,vec3(.24,.16,.24),affect.w*mask*lids*.51);
    sheen=exertion*front*(.43*brow+.14*cheek);
    if(exertion>.22) {
      float temple=smoothstep(.08,.48,p.z/faceSize.y);
      float first=fract(wetTime*.38+.18);
      float second=fract(wetTime*.51+.61);
      vec2 beadA=sweatBead(p.xy,vec2(-faceSize.x*.67+first*1.6,222.-first*12.),1.92);
      vec2 beadB=sweatBead(p.xy,vec2(faceSize.x*.76-second*1.2,223.-second*21.),1.80);
      vec2 beadC=sweatBead(p.xy,vec2(faceSize.x*.4,222.1),1.28);
      float flowA=smoothstep(0.,.11,first)*(1.-smoothstep(.83,1.,first));
      float flowB=smoothstep(0.,.14,second)*(1.-smoothstep(.80,1.,second));
      droplets=temple*(beadA*flowA*smoothstep(.22,.59,exertion)+
        beadB*flowB*smoothstep(.42,.85,exertion)+beadC*smoothstep(.67,1.,exertion));
      relief+=droplets.x*.25;
    }
  } else if(skinRegion==2) {
    color=mix(color,vec3(.76,.25,.195),.46*affect.x+.17*affect.y);
  }
  if(fabric) {
    broad+=weave*clothWeight*.27+(grain(p*vec3(.66,.13,.66))-.5)*.25;
    relief+=weave*clothWeight*.125+(grain(p*.19)-.5)*.13;
  }
  if(materialKind==5) {
    float strandWeight=1.-smoothstep(.45,1.65,max(fwidth(strands),fwidth(p.x+p.z)));
    broad+=strands*strandWeight*.17;
    relief+=strands*strandWeight*.035;
  }
  if(materialKind==4) {
    float warmth=(grain(p*.18)-.5)*.045;
    color+=vec3(warmth,.38*warmth,-.2*warmth)*(1.-pigment);
    relief+=pore*detailWeight*.018*skinMicroDetail;
  }
  color*=1.+(broad+grainFine*detailWeight)*finish.x*(1.-pigment*.65);
  vec3 surface=reliefNormal(n,relief*(1.-pigment*.72));

  vec3 key=normalize(keyVector);
  vec3 rim=normalize(vec3(.78,.25,-.43));
  float facing=dot(surface,key);
  float form=.51+.24*smoothstep(-.30,.07,facing)+.32*smoothstep(.18,.84,facing);
  float bounce=.102*smoothstep(-.5,.84,dot(surface,vec3(.4,-.85,.2)));
  float edgeLight=.12*smoothstep(.33,.92,dot(surface,rim));
  float highlight=finish.z*pow(max(0.,dot(surface,normalize(key+vec3(0,0,1)))),fabric?23.:36.);
  vec3 shaded=color*(form+bounce)+color*edgeLight*vec3(.69,.84,1.22)+vec3(1.,.93,.83)*highlight;
  float wetGlint=pow(max(0.,dot(surface,normalize(key+vec3(0.,0.,1.)))),25.);
  shaded=mix(shaded,shaded*vec3(.70,.82,.91),min(1.,droplets.x))+
    vec3(.91,.97,1.)*(droplets.y*.76+sheen*wetGlint*.16);
  float grazing=max(0.,n.z);
  float outline=smoothstep(.045,.19,grazing+edgeLight*.16);
  vec3 contour=color*.25+vec3(.019,.015,.013);
  shaded*=lightTint*lightStrength;
  gl_FragColor=vec4(mix(contour,shaded,outline),1.);
  #include <colorspace_fragment>
}`;

export function characterMaterial(color,drawing,kind='matte') {
  return new ShaderMaterial({
    vertexShader,fragmentShader,
    uniforms:{
      base:{value:new Color(color??'#fff')},
      drawing:{value:drawing??null},
      painted:{value:Boolean(drawing)},
      finish:{value:finishes[kind]},
      fabric:{value:['cloth','knit','denim'].includes(kind)},
      materialKind:{value:['matte','cloth','knit','denim','skin','hair'].indexOf(kind)},
      skinRegion:{value:0},skinMicroDetail:{value:1},faceSize:{value:new Vector2(36,30)},affect:{value:new Vector4()},
      exertion:{value:0},wetTime:{value:0},
      lightTint:{value:new Vector3(1,1,1)},lightStrength:{value:1},keyVector:{value:[-.53,.67,.64]},
    },
  });
}
