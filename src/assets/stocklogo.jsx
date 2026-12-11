
export default function StockLogo() {
  return (
    <svg viewBox="0 0 200 200" width="80">
      <defs>
        {/* အပေါ်ဘက်စာသားအတွက် */}
        <path
          id="topText"
          d="M 25,100 A 75,75 0 0,1 175,100"
          fill="none"
        />

        {/* အောက်ဘက်စာသားအတွက် */}
        <path
          id="bottomText"
          d="M 25,100 A 75,75 0 0,0 175,100"
          fill="none"
        />
      </defs>

      {/* အပြင်ဘက်အစိမ်းရောင်စက်ဝိုင်း */}
      <circle cx="100" cy="100" r="90"
        fill="#9689a7af" stroke="white" strokeWidth="3" />

      {/* အတွင်းဘက်အဖြူရောင်စည်း */}
      <circle cx="100" cy="100" r="68"
        fill="none" stroke="white" strokeWidth="3" />

      {/* အလယ်စက်ဝိုင်း */}
      <circle cx="100" cy="100" r="60"
        fill="white" stroke="#079d86" strokeWidth="5" />

      {/* အလယ်ပိုင်း အစိမ်းရောင်အပေါင်းပုံ */}
      <rect x="83" y="41" width="34" height="118" fill="#079d86" />
      <rect x="41" y="83" width="118" height="34" fill="#079d86" />

      {/* DHM အဖြူရောင်နောက်ခံ */}
      <rect x="62" y="86" width="76" height="28" fill="white" />

      {/* DHM စာသား */}
      <text x="100" y="108"
        textAnchor="middle"
        fontSize="23"
        fontWeight="bold"
        fill="#e31b23">
        DHM
      </text>

      {/* အပေါ်ဘက်ကွေးစာသား */}
      <text fill="white" fontSize="16"
        fontWeight="bold" letterSpacing="2">
        <textPath href="#topText"
          startOffset="50%" textAnchor="middle">
         STOCKCONTROL
        </textPath>
      </text>

      {/* အောက်ဘက်ကွေးစာသား */}
      <text fill="Red" fontSize="19"
        fontWeight="bold" letterSpacing="3"  >
        <textPath href="#bottomText"
          startOffset="50%" textAnchor="middle">
          
        </textPath>
      </text>

      {/* ဘယ်ညာကြယ်ပွင့် */}
      <text x="10" y="106" fontSize="30" fill="White">★</text>
      <text x="165" y="106" fontSize="30" fill="White">★</text>
      
    </svg>
  );
}
