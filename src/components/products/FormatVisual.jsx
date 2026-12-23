import Image from 'next/image';

// Cross-sections illustrate the format, not a particular dose or a finished product.
function Capsule() {
  return (
    <g transform="rotate(-30 230 155)">
      <rect x="84" y="102" width="292" height="106" rx="53" fill="#ded2e8" stroke="#502660" strokeWidth="2"/>
      <path d="M138 103h95v104h-95a52 52 0 1 1 0-104" fill="#fffdf8"/>
      {Array.from({length: 58}, (_, i) => (
        <circle key={i} cx={108 + (i * 31) % 119} cy={138 + ((i * 17) % 54)} r={2.3 + (i % 4)} fill={i % 3 ? '#eaa064' : '#f8d7b6'}/>
      ))}
      <path d="M215 101h108a54 54 0 1 1 0 108H215Z" fill="#542768"/>
      <path d="M222 184H335Q362 184 375 159Q373 200 326 206H222Z" fill="#412052"/>
      <path d="M235 119h86q18 0 29 13" fill="none" stroke="#9976a9" strokeWidth="6" strokeLinecap="round"/>
      <path d="M221 108v94" stroke="#9776ae" strokeWidth="1.5"/>
    </g>
  );
}

function Softgel() {
  return (
    <g transform="rotate(-30 232 155)">
      <ellipse cx="231" cy="154" rx="132" ry="79" stroke="#b15317" strokeWidth="2" fill="#efa234"/>
      <ellipse cx="231" cy="154" rx="121" ry="70" fill="#f7c063" stroke="#ffdb8d" strokeWidth="3"/>
      <ellipse cx="228" cy="150" rx="104" ry="60" fill="#ec8322"/>
      <path d="M111 166Q232 250 351 155Q304 211 224 204Q144 200 111 166Z" fill="#c75d16"/>
      <path d="M114 158Q230 211 347 164" fill="none" stroke="#faab4b" strokeWidth="1.5"/>
      <path d="M152 130Q187 100 243 104" fill="none" stroke="#fff5dc" strokeLinecap="round" strokeWidth="9"/>
      <ellipse cx="274" cy="108" rx="11" ry="5" fill="#ffedc6"/>
      <path d="M191 217q60 14 108-11" fill="none" stroke="#fff2af" strokeWidth="3" strokeLinecap="round"/>
    </g>
  );
}

function Sachet() {
  return (
    <g transform="rotate(13 230 155)">
      <path d="M163 44H297V71l-6 5 6 5V266H163V81l6-5-6-5Z" fill="#fffcf9" stroke="#774d85" strokeWidth="1.7"/>
      <path d="M267 61h28v9l-6 6 6 6v168h-28q32-95 0-189" fill="#e3d8e9"/>
      <path d="M164 219q62-22 131-112v142H164Z" fill="#542768"/>
      <path d="M164 211q65-22 131-116v10q-67 91-131 112" fill="#ed7427"/>
      <path d="M164 66h132m-132 178h132" stroke="#846d96" strokeDasharray="4 4"/>
      {Array.from({length:31}, (_, i) => (
        <path key={i} d={'M' + (170 + 4*i) + ' 47v12m0 193v11'} stroke="#9277a2" strokeWidth="1.4"/>
      ))}
      <g fill="none" stroke="#8b689d" strokeWidth="3">
        <path d="M182 106h59m-59 10h40m-40 29h29m-29 9h39"/>
      </g>
    </g>
  );
}

function Tablet() {
  return (
    <g transform="rotate(-16 230 155)">
      <path d="M109 140v39a121 61 0 0 0 242 0v-39Z" fill="#d9cde5" stroke="#583374" strokeWidth="2"/>
      <path d="M126 158v48q18 20 47 26v-54Z" fill="#f3effa"/>
      <path d="M297 183v47q49-16 52-53v-25Z" fill="#ad96bf"/>
      <path d="M110 173a120 61 0 0 0 240 0" stroke="#b8a0cc" strokeWidth="1" fill="none"/>
      <ellipse cx="230" cy="140" rx="121" ry="61" fill="#fffdfa" stroke="#583374" strokeWidth="2"/>
      <ellipse cx="230" cy="140" rx="113" ry="54" fill="#fcf8ff" stroke="#ddd1ed" strokeWidth="2"/>
      <path d="M129 174l196-70" stroke="#c4afdb" strokeWidth="11"/>
      <path d="M129 171l193-69" stroke="#81559e" strokeWidth="2.5"/>
    </g>
  );
}

function EffervescentTablets() {
  const bubbles = [[216,223,4],[248,224,3],[231,212,5],[260,203,4],[209,197,6],
    [241,191,4],[221,176,5],[258,174,6],[201,165,3],[238,155,7],[270,151,3],
    [218,142,4],[255,133,4],[224,118,6],[249,105,4],[231,88,3]];
  return (
    <g>
      <path d="M148 74h164l-14 160q-2 22-68 22t-68-22Z" fill="#fffcf9" fillOpacity=".78" stroke="#583374" strokeWidth="2.4"/>
      <path d="M156 130h148l-10 100q-2 17-64 17t-64-17Z" fill="#ded2e8"/>
      <ellipse cx="230" cy="130" rx="74" ry="16" fill="#f3effa" stroke="#b8a0cc" strokeWidth="1.6"/>
      <ellipse cx="230" cy="74" rx="82" ry="21" fill="#fffcf9" fillOpacity=".65" stroke="#583374" strokeWidth="2.4"/>
      <path d="m167 100 10 104m115-105-9 111" stroke="#fffdf8" strokeWidth="7" strokeLinecap="round" opacity=".9"/>
      <g transform="rotate(-13 232 231)">
        <path d="M198 226v9c0 15 67 15 67 0v-9Z" fill="#eaa064" stroke="#774d85" strokeWidth="1.4"/>
        <ellipse cx="231.5" cy="226" rx="33.5" ry="12" fill="#fff5dc" stroke="#774d85" strokeWidth="1.4"/>
        <path d="m213 227 37-3" stroke="#eaa064" strokeWidth="2" strokeLinecap="round"/>
      </g>
      {bubbles.map(([x,y,r])=><circle key={y} cx={x} cy={y} r={r} fill="#fffcf9" fillOpacity=".85" stroke={y>176?'#ed7427':'#9776ae'} strokeWidth="1.25"/>)}
      <path d="M174 237q17 12 56 12t56-12" fill="none" stroke="#ad96bf" strokeWidth="1.5"/>
    </g>
  );
}

const formats = { capsule: Capsule, softgel: Softgel, sachet: Sachet, tablet: Tablet, 'effervescent-tablets': EffervescentTablets };
const backgrounds = { capsule: '#ede7f5', softgel: '#fcf0db', sachet: '#f6e9e4', tablet: '#e8e8f4', 'effervescent-tablets': '#ede7f5' };

export default function FormatVisual({ id, priority = false }) {
  if (id === 'powder') {
    return <Image src="/protein-image.jpeg" width={735} height={552} priority={priority}
      sizes="(min-width: 960px) 48vw, 100vw" alt="A scoop in a bed of nutrition powder" className="size-full object-cover" />;
  }
  const Diagram = formats[id];
  if (!Diagram) return null;
  return (
    <svg role="img" aria-label={id === 'effervescent-tablets' ? 'Effervescent tablet dissolving in a glass of water with rising bubbles' : 'Illustration of a ' + id} viewBox="0 0 460 310"
      className="size-full" style={{ backgroundColor: backgrounds[id] }}>
      <g fill="none" stroke="#6f467f" strokeWidth="1" opacity=".22">
        <circle cx="230" cy="155" r="127" strokeDasharray="3 5" />
        <path d="M25 155h410M230 16v278M52 208L408 102" strokeDasharray="2 6" />
        <path d="M35 45v-16h16m358 0h16v16m0 220v16h-16m-358 0H35v-16"/>
      </g>
      <ellipse cx="231" cy="269" rx="85" ry="6" fill="#39264a" opacity=".06"/>
      <Diagram />
    </svg>
  );
}
