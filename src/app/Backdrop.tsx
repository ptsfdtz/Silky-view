import styles from "./page.module.css";

export default function Backdrop() {
  return (
    <svg className={styles.landscape} aria-hidden="true" viewBox="0 0 660 400" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="var(--sky-top)" />
          <stop offset=".72" stopColor="var(--horizon)" />
        </linearGradient>
        <linearGradient id="water" x2=".1" y2="1">
          <stop stopColor="var(--shore)" />
          <stop offset="1" stopColor="var(--water)" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="var(--sun)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--sun)" stopOpacity="0" />
        </radialGradient>
        <mask id="moon">
          <rect width="660" height="400" fill="white"/>
          <circle className={styles.night} cx="477" cy="80" r="37" fill="black"/>
        </mask>
      </defs>
      <path fill="url(#sky)" d="M0 0h660v400H0z"/>
      <g fill="#fff" className={styles.night}>
        {[ [70,100], [101,34], [186,65], [283,125], [388,51], [398,135], [604,43], [511,151], [330,83], [142,130], [547,67], [315,26], [253,43], [224,141], [568,108], [353,55] ].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={i%3===0?1.5:.9} opacity={i%2===0?.65:1}/>
        )}
        <path d="M365 85l1.6 6 5.4 1.5-5.4 1.5-1.6 6-1.6-6-5.4-1.5 5.4-1.5zM560 112l1.2 5 4.8 1.2-4.8 1.2-1.2 5-1.2-5-4.8-1.2 4.8-1.2z"/>
      </g>
      <circle cx="460" cy="101" r="135" fill="url(#glow)"/>
      <circle cx="460" cy="101" r="43" fill="var(--sun)" mask="url(#moon)"/>
      <g className={styles.day} fill="#fff" opacity=".68">
        <path d="M62 93c12-16 26-18 43-16 21-27 53-20 69 1 18-4 34-1 47 15z"/>
        <path d="M240 124c9-9 19-12 32-10 19-20 42-15 53 2 15-3 22 1 30 8z"/>
      </g>
      <path fill="var(--distant)" d="M0 220L132 150l38 19 70-28 75 36 74-34 82 44 70-37 119-40v165H0Z"/>
      <path fill="var(--middle)" d="M0 124l66 25 61 32 94 11 74 36 111-43 84 19 67-28 103-18v138H0Z"/>
      <path fill="var(--ridge)" d="M0 163c102 22 128 27 214 74 63 34 142-11 211-16 80-6 167-40 235-45v108H0Z"/>
      <path fill="url(#water)" d="M0 249h660v151H0z"/>
      <g stroke="var(--sun)" opacity=".64" strokeLinecap="round">
        <path d="M429 253h63m-82 6h92m-69 7h17m4 0h29m-73 8h88m-54 9h40m-64 13h72m-30 15h33m-63 8h46m-23 15h35" strokeWidth="2.5"/>
        <path d="M182 273h35m-55 16h79m66-28h53m-64 48h45m171-20h57m-91-13h41m-162 18h19m23 12h41"/>
      </g>
      <path fill="var(--near)" d="M0 203c102 32 112 61 207 66l-84 12L0 308ZM660 195l-73 42-76 13 149 23z"/>
      <path fill="var(--front)" d="M0 281c39 0 106 18 157 37 100 37 126 20 225 45 109 28 207-28 278-31v68H0Z"/>
      <path fill="var(--front)" d="M660 263l-72 18-53 39-45 18-79 28 249 24z"/>
      {[ [41,278,1.4], [75,283,.86], [108,308,1.3], [139,313,.73], [569,320,.95], [596,290,.74], [631,286,1.57] ].map(([x,y,k])=>
        <path key={x} transform={`translate(${x} ${y}) scale(${k})`} fill="var(--front)"
          d="M-2 10v-17h-21l14-22h-10l12-18h-7L0-76l14 29H7l12 18H9L23-7H2v17Z"/>
      )}
    </svg>
  );
}
