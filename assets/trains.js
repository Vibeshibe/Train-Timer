document.getElementById("trains-art").insertAdjacentHTML("beforeend", `
<!-- Each vehicle uses the same wheel contact point at y=93. -->
<g id="bogie" class="running-gear">
  <rect x="-11" y="-4" width="22" height="7" rx="3"/>
  <circle cx="-7" r="5"/>
  <circle cx="7" r="5"/>
</g>

<g id="ice-door">
  <rect width="10" height="31" y="54" rx="2" fill="#d0d9d3"/>
  <rect x="3" y="57" width="4" height="9" rx="1" class="train-window"/>
</g>
<g id="ice-intermediate">
  <rect y="47" width="114" height="39" rx="5" fill="#eaece2"/>
  <path d="M5 47H109L114 54H0Z" fill="#f7f7ef"/>
  <rect x="16" y="57" width="78" height="12" rx="3" class="train-window"/>
  <path d="M32 57h3v12h-3z M51 57h3v12h-3z M70 57h3v12h-3z" fill="#eaece2"/>
  <use href="#ice-door" x="3"/>
  <use href="#ice-door" x="100"/>
  <rect y="77" width="114" height="4" fill="#d93647"/>
</g>
<g id="ice-cab">
  <path d="M0 53Q0 47 7 47H83Q112 47 131 73L138 80Q140 86 133 87H0Z" fill="#f7f7ef"/>
  <path d="M0 81H137L138 82Q140 87 133 87H0Z" fill="#d9ddd6"/>
  <use href="#ice-door" x="4"/>
  <use href="#ice-door" x="76"/>
  <path d="M0 77H135L138 81H0Z" fill="#d93647"/>
  <rect x="16" y="57" width="57" height="12" rx="3" class="train-window"/>
  <path d="M31 57h3v12h-3z M51 57h3v12h-3z" fill="#f7f7ef"/>
  <path d="M90 52Q107 55 119 66H96Z" class="train-window"/>
  <ellipse cx="130" cy="74" rx="4" ry="2" class="train-lamp"/>
</g>
<g id="ice-coach-gear">
  <use href="#bogie" x="20" y="88"/>
  <use href="#bogie" x="94" y="88"/>
</g>
<g id="ice-3">
  <g class="wheel-gear">
    <use href="#bogie" x="60" y="88"/><use href="#bogie" x="121" y="88"/>
    <use href="#ice-coach-gear" x="143"/>
    <use href="#ice-coach-gear" x="261"/>
    <use href="#ice-coach-gear" x="379"/>
    <use href="#bogie" x="515" y="88"/><use href="#bogie" x="576" y="88"/>
  </g>
  <g class="train-body">
    <rect x="110" y="58" width="396" height="23" rx="3" fill="#687a78"/>
    <use href="#ice-cab" transform="translate(139 0) scale(-1 1)" class="rear-cab"/>
    <use href="#ice-intermediate" x="143"/>
    <use href="#ice-intermediate" x="261"/>
    <use href="#ice-intermediate" x="379"/>
    <use href="#ice-cab" x="497"/>
  </g>
</g>

<g id="electric-coach-door">
  <rect y="54" width="14" height="30" rx="2" fill="#ddc296"/>
  <path d="M0 73H14V82Q14 84 12 84H2Q0 84 0 82Z" fill="#284c67"/>
  <rect x="3.5" y="57" width="7" height="12" rx="1.5" class="train-window"/>
  <rect x="10" y="70.5" width="2" height="1.5" rx=".6" fill="#887960"/>
</g>
<g id="electric-coach">
  <rect y="48" width="126" height="38" rx="4" fill="#f2ddaf"/>
  <path d="M0 53Q0 47 7 46H119Q126 47 126 53Z" fill="#46545a"/>
  <path d="M0 73H126V82Q126 86 122 86H4Q0 86 0 82Z" fill="#315c79"/>
  <use href="#electric-coach-door" x="4"/>
  <use href="#electric-coach-door" x="108"/>
  <g class="train-window">
    <rect x="22" y="57" width="11" height="11" rx="1"/>
    <rect x="39" y="57" width="11" height="11" rx="1"/>
    <rect x="56" y="57" width="11" height="11" rx="1"/>
    <rect x="73" y="57" width="11" height="11" rx="1"/>
    <rect x="90" y="57" width="11" height="11" rx="1"/>
  </g>
</g>
<g id="electric-coach-gear">
  <use href="#bogie" x="20" y="88"/>
  <use href="#bogie" x="106" y="88"/>
</g>
<g id="classic-electric">
  <g class="wheel-gear">
    <use href="#electric-coach-gear"/>
    <use href="#electric-coach-gear" x="132"/>
    <use href="#electric-coach-gear" x="264"/>
    <use href="#bogie" x="416" y="88"/><use href="#bogie" x="507" y="88"/>
  </g>
  <g class="train-body">
    <rect x="100" y="77" width="366" height="6" fill="#384c4b"/>
    <use href="#electric-coach"/>
    <use href="#electric-coach" x="132"/>
    <use href="#electric-coach" x="264"/>
    <use href="#electric-locomotive" x="397"/>
  </g>
</g>
<g id="electric-locomotive">
    <path d="M0 49L9 41H116L129 48V80Q129 85 124 85H5Q0 85 0 80Z" fill="#275b83"/>
    <path d="M0 49L9 41H116L129 48V51H0Z" fill="#667473"/>
    <path d="M0 76H129V81Q129 85 124 85H5Q0 85 0 81Z" fill="#304555"/>
    <rect y="71" width="129" height="3" fill="#ecd5a4"/>
    <g class="train-window">
      <rect x="8" y="54" width="14" height="11" rx="1"/>
      <rect x="100" y="54" width="11" height="11" rx="1"/>
      <path d="M116 54H129V65H118Z"/>
    </g>
    <path d="M35 55h9v12h-9z M48 55h9v12h-9z M61 55h9v12h-9z M74 55h9v12h-9z"
          fill="#254b68"/>
    <rect x="23" y="37" width="78" height="4" rx="1" fill="#414e4d"/>
    <rect x="45" y="69" width="35" height="2" rx="1" fill="#7a9cac"/>
    <path d="M23 37L35 23H49L62 37H57L47 27H37L28 37Z" fill="#435654"/>
    <rect x="31" y="21" width="21" height="3" rx="1" fill="#435654"/>
    <ellipse cx="125" cy="69" rx="2.5" ry="2" class="train-lamp"/>
</g>

<g id="steam-coach-door">
  <rect y="52" width="14" height="32" rx="2" fill="#244a43"/>
  <rect x="3.5" y="55" width="7" height="13" rx="1.4" class="train-window"/>
  <rect x="10" y="70" width="2" height="1.5" rx=".6" fill="#d4b67d"/>
</g>
<g id="steam-coach">
  <rect y="46" width="111" height="40" rx="4" fill="#315b51"/>
  <path d="M0 51Q0 43 8 43H103Q111 43 111 51Z" fill="#394d4a"/>
  <use href="#steam-coach-door" x="5"/>
  <use href="#steam-coach-door" x="92"/>
  <path d="M0 73H111V75H0Z" fill="#c4a76b"/>
  <g class="train-window">
    <rect x="23" y="55" width="11" height="13" rx="2"/>
    <rect x="40" y="55" width="11" height="13" rx="2"/>
    <rect x="57" y="55" width="11" height="13" rx="2"/>
    <rect x="74" y="55" width="11" height="13" rx="2"/>
  </g>
</g>
<g id="driving-wheel">
  <circle r="12" fill="#833c3d"/>
  <path d="M-2-10h4v20h-4z M-10-2h20v4h-20z" fill="#cd5a4b"/>
  <circle r="3.5" fill="#e48160"/>
</g>
<g id="steam-train">
  <g class="wheel-gear">
    <use href="#bogie" x="17" y="88"/><use href="#bogie" x="94" y="88"/>
    <use href="#bogie" x="134" y="88"/><use href="#bogie" x="211" y="88"/>
    <use href="#bogie" x="255" y="88"/><use href="#bogie" x="290" y="88"/>
    <g transform="translate(316 0)">
      <path d="M0 72H166L174 78V82H0Z" fill="#bc5248"/>
      <use href="#driving-wheel" x="44" y="81"/>
      <use href="#driving-wheel" x="73" y="81"/>
      <use href="#driving-wheel" x="102" y="81"/>
      <use href="#bogie" x="147" y="88"/>
      <rect x="40" y="79" width="66" height="4" rx="2" fill="#e48160"/>
    </g>
  </g>
  <g class="train-body">
    <rect x="74" y="77" width="252" height="6" fill="#35423f"/>
    <use href="#steam-coach"/>
    <use href="#steam-coach" x="117"/>
    <use href="#steam-tender" x="234"/>
    <use href="#steam-locomotive" x="316"/>
  </g>
</g>
<g id="steam-tender">
    <path d="M4 43L12 38L20 39L29 35L37 39L47 37L59 43Z" fill="#2a383a"/>
    <path d="M0 44H78V84H10Q0 84 0 74Z" fill="#303d40"/>
    <path d="M0 77H78V84H9Q3 84 0 80Z" fill="#b64d45"/>
</g>
<g id="steam-locomotive">
    <path d="M23 42H144Q162 42 164 61V75H23Z" fill="#2c393d"/>
    <path d="M32 42H144Q156 42 159 48H32Z" fill="#3e4f51"/>
    <path d="M103 42h3v29h-3z M148 43h2v28h-2z" fill="#3b4b4c"/>
    <path d="M66 42V38Q66 31 75 31Q84 31 84 38V42Z" fill="#2c393d"/>
    <path d="M128 43L126 24H141L139 43Z" fill="#2c393d"/>
    <rect x="124" y="22" width="19" height="5" rx="2" fill="#3b494a"/>
    <path d="M0 39Q0 34 6 33H36Q42 33 42 39V76H0Z" fill="#354347"/>
    <rect x="10" y="44" width="20" height="17" rx="2" class="train-window"/>
    <circle cx="164" cy="62" r="3.5" class="train-lamp"/>
</g>

<g id="commuter-door">
  <rect width="16" height="27" rx="2" fill="#eee5cd"/>
  <rect x="2" y="3" width="5" height="10" rx="1" class="train-window"/>
  <rect x="9" y="3" width="5" height="10" rx="1" class="train-window"/>
  <rect x="7.5" y="2" width="1" height="23" fill="#c0bbaa"/>
</g>
<g id="commuter-middle">
  <rect y="45" width="111" height="41" rx="4" fill="#d34142"/>
  <path d="M0 50Q0 45 7 45H104Q111 45 111 50Z" fill="#747f7b"/>
  <rect x="3" y="55" width="105" height="11" rx="3" class="train-window"/>
  <use href="#commuter-door" x="17" y="53"/>
  <use href="#commuter-door" x="48" y="53"/>
  <use href="#commuter-door" x="79" y="53"/>
  <path d="M0 81H111V83Q111 86 107 86H4Q0 86 0 83Z" fill="#a8333e"/>
</g>
<g id="commuter-cab">
  <path d="M0 45H92Q111 45 120 53L126 66V80Q126 86 118 86H0Z" fill="#d34142"/>
  <path d="M0 45H92Q108 45 116 50H0Z" fill="#747f7b"/>
  <rect x="5" y="55" width="87" height="11" rx="3" class="train-window"/>
  <use href="#commuter-door" x="15" y="53"/>
  <use href="#commuter-door" x="44" y="53"/>
  <use href="#commuter-door" x="73" y="53"/>
  <path d="M102 51Q112 51 120 56L124 66H104Z" fill="#2b414c"/>
  <path d="M0 81H126Q126 86 118 86H0Z" fill="#a8333e"/>
  <rect x="118" y="72" width="6" height="3" rx="1.5" class="train-lamp"/>
  <rect x="105" y="67" width="10" height="2" rx="1" fill="#f5c386"/>
</g>
<g id="br-423">
  <g class="wheel-gear">
    <use href="#bogie" x="24" y="88"/>
    <use href="#bogie" x="128" y="88"/>
    <use href="#bogie" x="243" y="88"/>
    <use href="#bogie" x="358" y="88"/>
    <use href="#bogie" x="462" y="88"/>
  </g>
  <g class="train-body">
    <rect x="110" y="49" width="275" height="36" rx="4" fill="#485554"/>
    <use href="#commuter-cab" transform="translate(126 0) scale(-1 1)" class="rear-cab"/>
    <use href="#commuter-middle" x="130"/>
    <use href="#commuter-middle" x="245"/>
    <use href="#commuter-cab" x="360"/>
    <path d="M182 45L194 33H205L215 45H211L203 36H196L187 45Z" fill="#536360"/>
    <rect x="190" y="31" width="18" height="3" rx="1" fill="#536360"/>
  </g>
</g>
`);
