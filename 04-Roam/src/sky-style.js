export const style=`
#roam-ui .r-square.r-airbtn{width:auto;padding:0 12px;color:#bcffee}
#roam-ui .r-airbtn kbd{height:20px;min-width:20px;font-size:11px}
#roam-ui .sky-active.sky-clean~.r-toast{display:none!important}
#roam-ui .sky-active>.r-toolbar{z-index:4}
#roam-ui .sky-active>:not(.r-toolbar):not(.sky-layer){display:none!important}
#roam-ui .sky-active .r-airbtn{background:#8bf5db;color:#0e2b33;border-color:#82fadf}
#roam-ui .sky-active .r-airbtn kbd{color:#0e2b33;border-color:#102a3652}
#roam-ui .sky-active.sky-clean>:is(.r-toolbar,.sky-layer){display:none!important}
.sky-layer{position:absolute;inset:0;pointer-events:none;font-size:clamp(13px,.85vw,17px);--sk-glass:linear-gradient(120deg,#081d2cf2,#0e2a39e0);--sk-hair:#d8fff02e}
.sky-layer svg{width:1.35em;height:1.35em}
.sky-upper,.sky-lower{position:absolute;left:var(--edge);display:flex;align-items:center;gap:10px}
.sky-upper{top:var(--inset);z-index:3}
.sky-lower{bottom:var(--inset);max-width:calc(100vw - var(--edge)*2)}
.sky-layer :is(.sky-box,.sky-options),#roam-ui .sky-layer button.sky-box{display:flex;align-items:center;gap:10px;background:var(--sk-glass);padding:0 15px;height:clamp(39px,2.85vw,55px);border-radius:10px;border:1px solid var(--sk-hair);box-shadow:var(--small-shadow)}
.sky-name svg,.sky-box svg{color:var(--mint)}
.sky-name strong{font-size:1.11em;letter-spacing:.07em}
.sky-name span{border-left:1px solid var(--sk-hair);padding-left:11px;font-weight:400;color:#aeeedc;letter-spacing:.14em}
#roam-ui .sky-layer .sky-box:hover,#roam-ui .sky-layer button.sky-box[aria-pressed=true]{background:#103947;color:var(--mint);border-color:#95f2df87}
.sky-labels{position:absolute;inset:0;z-index:0;overflow:hidden}
#roam-ui .sky-labels button{position:absolute;top:0;left:0;background:#112936e6;box-shadow:0 1px 4px #081f3845;border:1px solid #d8eaf935;gap:6px;padding:5px 10px;font-size:1em;line-height:1.25;font-weight:550;letter-spacing:.02em;color:white;border-radius:6px;max-width:260px;will-change:transform}
#roam-ui .sky-labels button::before{content:"";position:absolute;background:linear-gradient(#fcfffd9e,#f8fffe);height:12px;width:1px;top:100%;left:50%}
#roam-ui .sky-labels button::after{content:"";position:absolute;background:white;box-shadow:0 0 0 1px #05131a50,0 1px 5px #07192880;width:5px;height:5px;border-radius:50%;top:calc(100% + 11px);left:calc(50% - 2px)}
#roam-ui .sky-labels button.sky-pin{border-color:#82efcf78;background:#0a303de8}
#roam-ui .sky-labels button.sky-pin i{width:6px;height:6px;border-radius:50%;background:var(--mint)}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel){background:#89f5da;color:#08232b;z-index:2;border-color:white}
#roam-ui .sky-labels button:is(:hover,:focus-visible,.sky-sel) i{background:#0e5d60}
#roam-ui .sky-labels button.sky-spot{height:10px;width:10px;border-radius:100%;background:#d3fff6;border:2px solid #1a4151;color:transparent;padding:0;overflow:hidden}
#roam-ui .sky-labels button.sky-spot:hover{color:#093344;width:auto;border-radius:5px;overflow:visible;height:auto;padding:4px 10px;z-index:3}
#roam-ui .sky-labels button.sky-spot:not(:hover) i{display:none}
.sky-layer .sky-box.sky-meter{height:36px;color:#cce4eb;font-size:.96em}
.sky-meter b{min-width:3ch;text-align:right;color:#fff;font:600 1.2em var(--mono)}
.sky-meter i{width:1px;background:var(--sk-hair);height:15px}
.sky-compass{color:var(--mint)}
.sky-options{pointer-events:auto}
.sky-layer .sky-hints{font-weight:500;text-shadow:0 1px 3px #00162d,0 0 9px #011025;letter-spacing:.04em;color:white;margin-left:6px}
.sky-layer .sky-hints strong{font-weight:700;color:#d7fff5}
.sky-layer .sky-panel{position:absolute;bottom:calc(var(--inset) + 59px);left:var(--edge);overflow:hidden;width:min(348px,calc(100vw - 2*var(--edge)));background:var(--sk-glass);border:1px solid var(--sk-hair);box-shadow:0 8px 30px #0018274a;border-radius:16px;pointer-events:auto;line-height:1.72;backdrop-filter:blur(15px)}
.sky-layer .sky-card{padding:18px 20px}
.sky-card small{display:flex;align-items:center;gap:8px;color:#a9eadc;font-size:.9em;letter-spacing:.1em}
.sky-card small::before{content:'';background:var(--mint);width:7px;height:7px;border-radius:100%}
.sky-card h2{font-size:1.59em;line-height:1.24;letter-spacing:.036em;padding:8px 0}
.sky-card p{font-size:1.01em;color:#deedf0;text-wrap:pretty}
#roam-ui .sky-layer .sky-enter{display:flex;width:100%;justify-content:flex-start;text-align:left;margin-top:12px;padding:8px 12px;border:1px solid #a1f5e456;border-radius:8px;color:var(--mint);background:#9af6e419;font-size:.98em}
#roam-ui .sky-layer .sky-enter::after{content:"›";margin-left:auto;font-size:1.4em;line-height:1}
#roam-ui .sky-layer .sky-enter:hover{background:#b2ffee39;border-color:var(--mint)}
#roam-ui .sky-layer .sky-filter{position:absolute;top:14px;right:50px;font-size:.85em;border:1px solid #affee443;color:#bdffef;padding:3px 10px;border-radius:7px}
#roam-ui .sky-layer .sky-filter:hover,#roam-ui .sky-layer .sky-filter[aria-pressed=true]{color:#092633;background:var(--mint)}
.sky-card footer{display:flex;align-items:center;gap:8px;margin-top:15px}
#roam-ui .sky-layer .sky-action{border-radius:8px;height:36px;font-weight:550;padding:0 13px;background:var(--mint);color:#092633;flex:1}
#roam-ui .sky-layer .sky-action:hover{background:#c2fff1}
#roam-ui .sky-layer .sky-secondary{background:#ddfff21a;color:white}
#roam-ui .sky-layer .sky-secondary:hover,#roam-ui .sky-layer .sky-secondary[aria-pressed=true]{background:#ddfff235;color:var(--mint)}
#roam-ui .sky-layer .sky-x{position:absolute;right:11px;top:10px;width:32px;height:32px;border-radius:8px;color:#c0d3d8}
#roam-ui .sky-layer .sky-x:hover{background:#ffffff22;color:white}
.sky-layer .sky-panel.sky-list{width:min(307px,calc(100vw - 2*var(--edge)));top:calc(var(--inset) + clamp(49px,3.7vw,71px));max-height:600px;display:flex;flex-direction:column;border-radius:12px;z-index:3}
.sky-list h2{padding:15px 18px 11px;font-size:1.11em}
.sky-list label{background:#ccfff211;margin:0 14px 10px;padding:6px 10px;border-radius:8px;display:flex;gap:8px;color:var(--mint);align-items:center;border:1px solid #ffffff25}
#roam-ui .sky-list input{min-width:0;width:100%;color:white;cursor:text}
#roam-ui .sky-list input:focus{outline:none}
#roam-ui .sky-list label:focus-within{border-color:var(--mint)}
#roam-ui .sky-list input::placeholder{color:#abc2cc}
.sky-list section{overflow:auto;padding:0 8px 10px;scrollbar-gutter:stable}
#roam-ui .sky-list section button{width:100%;padding:8px 11px;display:flex;text-align:left;white-space:normal;justify-content:space-between;border-radius:6px;line-height:1.4}
#roam-ui .sky-list section button small{color:#98c6ca;white-space:nowrap}
#roam-ui .sky-list section button:hover,#roam-ui .sky-list section button:focus-visible{background:#90ffd723;color:var(--mint)}
#roam-ui .sky-list section p{padding:5px 12px 14px;color:#cce6e8}
@media(max-width:1470px){#roam-ui .r-airbtn kbd,.sky-layer .sky-hints em{display:none}}
@media(max-width:1280px){#roam-ui .r-square.r-airbtn{padding:0 10px}#roam-ui .r-airbtn span{display:none}}
@media(max-width:1100px){.sky-layer .sky-hints{font-size:12px}.sky-layer .sky-box.sky-meter{display:none}}
@media(max-width:960px){.sky-name span{display:none}.sky-layer .sky-hints{display:none}#roam-ui .r-airbtn span{display:none}}
@media(max-width:800px){#roam-ui .r-square.r-airbtn{padding:0 8px}.sky-upper{top:calc(var(--inset) + 41px)}.sky-layer .sky-panel.sky-list{top:calc(var(--inset) + 85px)}}
@media(max-width:620px){.sky-layer .sky-box,#roam-ui .sky-layer button.sky-box{height:33px;padding:0 9px;gap:6px;font-size:12px}.sky-layer .sky-panel{bottom:calc(var(--inset) + 44px)}.sky-layer .sky-card{padding:13px}.sky-layer .sky-card p{font-size:12px}.sky-layer .sky-card h2{font-size:18px}}
@media(max-height:520px){.sky-layer .sky-panel{max-height:53vh;overflow:auto}.sky-layer .sky-card{padding:11px 13px}.sky-card footer{margin-top:8px}.sky-card h2{font-size:1.28em}}
`
