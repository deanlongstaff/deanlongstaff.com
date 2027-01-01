/**
 * DESCRIPTION: Small retro desk scene that replaces the former day-job logo.
 * Pixel-art Dean at a CRT, with a few tiny AI agent windows running.
 *
 * Author: Dean Longstaff
 */

function AiDeskVisual() {
  return (
    <figure className="ai-desk-visual mx-auto mb-1 w-full max-w-[280px] text-[16px] max-md:mt-6">
      <svg
        className="ai-desk-visual__svg block h-auto w-full"
        viewBox="0 0 280 196"
        role="img"
        aria-labelledby="ai-desk-title ai-desk-desc"
      >
        <title id="ai-desk-title">Dean at a desk with AI agents</title>
        <desc id="ai-desk-desc">
          Pixel-art illustration of Dean sitting at a retro terminal, with three small AI agent windows showing drafting, reviewing, and shipping.
        </desc>

        {/* Desk surface */}
        <rect x="18" y="158" width="244" height="14" rx="2" fill="#c4a574" />
        <rect x="18" y="170" width="244" height="8" fill="#8d6a3e" />
        <rect x="42" y="178" width="10" height="14" fill="#6f522e" />
        <rect x="228" y="178" width="10" height="14" fill="#6f522e" />

        {/* Mug */}
        <rect x="214" y="142" width="16" height="16" rx="2" fill="#ee6c4d" />
        <rect x="230" y="146" width="6" height="8" rx="2" fill="none" stroke="#ee6c4d" strokeWidth="2" />
        <rect x="218" y="146" width="8" height="3" fill="#f5c857" />

        {/* CRT monitor */}
        <rect x="100" y="82" width="86" height="68" rx="6" fill="#172b40" />
        <rect x="108" y="90" width="70" height="46" rx="2" fill="#0d1a28" />
        <rect x="112" y="94" width="62" height="38" fill="#123044" />
        <rect x="116" y="100" width="26" height="3" fill="#43b9d2" />
        <rect x="116" y="107" width="40" height="3" fill="#f5c857" />
        <rect x="116" y="114" width="32" height="3" fill="#ee6c4d" />
        <rect className="ai-desk-visual__cursor" x="116" y="121" width="8" height="8" fill="#43b9d2" />
        <rect x="132" y="150" width="22" height="8" fill="#172b40" />
        <rect x="122" y="156" width="42" height="4" rx="1" fill="#243e50" />

        {/* Keyboard */}
        <rect x="108" y="148" width="70" height="10" rx="2" fill="#2a3d52" />
        <rect x="112" y="151" width="8" height="4" fill="#e5f1f1" />
        <rect x="122" y="151" width="8" height="4" fill="#e5f1f1" />
        <rect x="132" y="151" width="8" height="4" fill="#e5f1f1" />
        <rect x="142" y="151" width="8" height="4" fill="#e5f1f1" />
        <rect x="152" y="151" width="8" height="4" fill="#e5f1f1" />
        <rect x="162" y="151" width="12" height="4" fill="#f5c857" />

        {/* Pixel Dean */}
        <g className="ai-desk-visual__dean">
          {/* Chair */}
          <rect x="52" y="118" width="36" height="8" fill="#3d5368" />
          <rect x="48" y="126" width="8" height="32" fill="#2a3d52" />
          <rect x="84" y="126" width="8" height="32" fill="#2a3d52" />
          {/* Body */}
          <rect x="58" y="96" width="28" height="24" fill="#ee6c4d" />
          <rect x="62" y="120" width="10" height="18" fill="#172b40" />
          <rect x="74" y="120" width="10" height="18" fill="#172b40" />
          <rect x="60" y="136" width="12" height="6" fill="#243e50" />
          <rect x="74" y="136" width="12" height="6" fill="#243e50" />
          {/* Arms */}
          <rect x="50" y="100" width="10" height="8" fill="#f0c7a0" />
          <rect x="84" y="100" width="18" height="8" fill="#f0c7a0" />
          <rect x="98" y="104" width="16" height="6" fill="#f0c7a0" />
          {/* Head */}
          <rect x="60" y="68" width="24" height="24" fill="#f0c7a0" />
          <rect x="58" y="64" width="28" height="10" fill="#3b2a22" />
          <rect x="58" y="72" width="6" height="12" fill="#3b2a22" />
          <rect x="80" y="72" width="6" height="10" fill="#3b2a22" />
          <rect x="66" y="78" width="4" height="4" fill="#172b40" />
          <rect x="76" y="78" width="4" height="4" fill="#172b40" />
          <rect x="70" y="86" width="8" height="2" fill="#c47a62" />
        </g>

        {/* Agent windows */}
        <g className="ai-desk-visual__agent ai-desk-visual__agent--draft">
          <rect x="18" y="18" width="92" height="42" rx="3" fill="#fffefa" stroke="#172b40" strokeWidth="2" />
          <rect x="18" y="18" width="92" height="12" fill="#172b40" />
          <circle className="ai-desk-visual__dot" cx="26" cy="24" r="2.5" fill="#f5c857" />
          <text x="34" y="27" fill="#f7f4eb" fontFamily="DM Mono, monospace" fontSize="7">
            AGENT_A
          </text>
          <text x="24" y="42" fill="#172b40" fontFamily="DM Mono, monospace" fontSize="7">
            drafting…
          </text>
          <text x="24" y="52" fill="#647583" fontFamily="DM Mono, monospace" fontSize="6">
            tokens flowing
          </text>
        </g>

        <g className="ai-desk-visual__agent ai-desk-visual__agent--review">
          <rect x="168" y="14" width="96" height="42" rx="3" fill="#fffefa" stroke="#172b40" strokeWidth="2" />
          <rect x="168" y="14" width="96" height="12" fill="#172b40" />
          <circle className="ai-desk-visual__dot ai-desk-visual__dot--delay" cx="176" cy="20" r="2.5" fill="#43b9d2" />
          <text x="184" y="23" fill="#f7f4eb" fontFamily="DM Mono, monospace" fontSize="7">
            AGENT_B
          </text>
          <text x="174" y="38" fill="#172b40" fontFamily="DM Mono, monospace" fontSize="7">
            reviewing…
          </text>
          <text x="174" y="48" fill="#647583" fontFamily="DM Mono, monospace" fontSize="6">
            checks passing
          </text>
        </g>

        <g className="ai-desk-visual__agent ai-desk-visual__agent--ship">
          <rect x="196" y="68" width="72" height="38" rx="3" fill="#fffefa" stroke="#172b40" strokeWidth="2" />
          <rect x="196" y="68" width="72" height="12" fill="#172b40" />
          <circle className="ai-desk-visual__dot ai-desk-visual__dot--late" cx="204" cy="74" r="2.5" fill="#ee6c4d" />
          <text x="212" y="77" fill="#f7f4eb" fontFamily="DM Mono, monospace" fontSize="7">
            AGENT_C
          </text>
          <text x="202" y="92" fill="#172b40" fontFamily="DM Mono, monospace" fontSize="7">
            shipping…
          </text>
        </g>
      </svg>
      <figcaption className="mt-2 font-mono text-[0.58rem] tracking-[0.08em] text-muted uppercase">
        Dean.exe // agents running
      </figcaption>
    </figure>
  );
}

export default AiDeskVisual;
