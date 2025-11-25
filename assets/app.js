(function(){
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  
  // === CONFIGURATION ===
  // NHS Guidelines: 600kcal deficit is the standard recommendation for sustainable loss
  const NHS_DEFICIT = 600; 
  const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  const OUT_UNITS = { kcal:{label:'Calories', short:'kcal', factor:1}, kJ:{label:'kJ', short:'kJ', factor:4.1868} };
  const toUnit = (kcal, unit) => Math.round(kcal * OUT_UNITS[unit].factor);

  // === UNIT CONVERSION ===
  const cmFromUS = (ft,inches)=> (Number(ft)||0)*30.48 + (Number(inches)||0)*2.54;
  const kgFromLb = lb => (Number(lb)||0) * 0.45359237;
  // Robust Stone logic: handles empty strings safely
  const kgFromStLb = (st,lb)=> (Number(st)||0)*6.35029318 + (Number(lb)||0)*0.45359237;

  // === BMR FORMULAS ===
  const bmrMifflin = ({gender, weightKg, heightCm, age}) => 10*weightKg + 6.25*heightCm - 5*age + (gender==='male' ? 5 : -161);
  const bmrHarris  = ({gender, weightKg, heightCm, age}) => gender==='male'
        ? 88.362 + 13.397*weightKg + 4.799*heightCm - 5.677*age
        : 447.593 +  9.247*weightKg + 3.098*heightCm - 4.330*age;
  const bmrKatch   = ({weightKg, bodyFatPct}) => { 
    if(bodyFatPct===undefined||bodyFatPct===''||bodyFatPct===null) return NaN; 
    const LBM=weightKg*(1-Number(bodyFatPct)/100); 
    return 370 + (21.6 * LBM); 
  };

  const activityLabels = {
    "1":"BMR (no activity)","1.2":"Sedentary","1.375":"Light","1.55":"Moderate",
    "1.725":"Active (3–4x/week)","1.9":"Intense (6–7x/week)","1.95":"Very Intense (Physical Job)"
  };

  // === TABS SYSTEM ===
  // Auto-detect the default unit from HTML (solves the US-default bug)
  let currentUnit = $('.tab[aria-selected="true"]')?.dataset.unit || 'metric';
  
  $$('.tab').forEach(btn=>btn.addEventListener('click', ()=>{
    currentUnit = btn.dataset.unit;
    // UI Update
    $$('.tab').forEach(t=>t.setAttribute('aria-selected', String(t===btn)));
    $$('[data-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.pane!==currentUnit));
    
    // Accessibility: Move focus to the first input of the new pane
    const firstInput = $(`#${currentUnit}-fields input`);
    if(firstInput) firstInput.focus();
  }));

  // Show/hide Body Fat% for Katch–McArdle
  const formulaSel = $('#formula'), bfWrap = $('#bf-wrapper');
  function syncBfVisibility(){ bfWrap.style.display = (formulaSel.value==='katch') ? '' : 'none'; }
  syncBfVisibility(); formulaSel.addEventListener('change', syncBfVisibility);

  // === ZIGZAG LOGIC ===
  function buildZigzag(targetKcal, highKcal, highIdxSet, step=25){
    const days=7, lows=days-highIdxSet.size;
    let low = (days*targetKcal - highIdxSet.size*highKcal)/lows;
    let lowRounded = Math.round(low/step)*step;
    const arr = Array(days).fill(lowRounded);
    highIdxSet.forEach(i=>arr[i]=highKcal);
    const targetSum = days*targetKcal;
    const sum = () => arr.reduce((a,b)=>a+b,0);
    let delta = Math.round(targetSum - sum());
    const lowIdxs = [...Array(days).keys()].filter(i=>!highIdxSet.has(i));
    let j=0;
    while (Math.abs(delta) >= step && j < 200){
      const idx = lowIdxs[j % lowIdxs.length];
      arr[idx] += Math.sign(delta) * step;
      delta = Math.round(targetSum - sum());
      j++;
    }
    return arr;
  }

  function renderClassic(targets, maintainKcal, unitKey){
    const rows = $('#classic-rows');
    $('#classic').classList.remove('hidden');
    rows.innerHTML = '';
    const U = OUT_UNITS[unitKey];
    const fmt = kcal => `${toUnit(kcal, unitKey).toLocaleString()} ${U.label}`;

    const items = [
      {name:'Maintain weight', v:targets.maintain, pct:'100%'},
      {name:'Mild weight loss', v:targets.mildLoss, pct:'(-250 kcal)'},
      // SEO GOLD: Explicitly mention NHS
      {name:'NHS Recommended Loss', v:targets.loss, pct:`(-${NHS_DEFICIT} kcal)`},
      {name:'Extreme weight loss', v:targets.extremeLoss, pct:'(-1000 kcal)'}
    ];
    
    items.forEach(it=>{
      const row = document.createElement('div');
      row.className='row';
      // Highlight the NHS row for user attention
      const isNHS = it.name.includes('NHS');
      const extraClass = isNHS ? 'style="background-color:#eff6ff; border-color:#bfdbfe;"' : '';
      
      row.innerHTML = `<div ${extraClass}>${it.name} ${isNHS ? '<span style="font-size:0.8em; color:#2563eb; display:block">Best for long-term results</span>' : ''}</div>
                       <div class="val">${fmt(it.v)}</div>
                       <div class="pct">${it.pct}</div>`;
      rows.appendChild(row);
    });

    $('#gainText').innerHTML = `For weight gain, the NHS suggests a surplus of ~250–500 ${U.label}. Recommended: <b>${fmt(targets.mildGain)}</b>.`;

    const zz1mild = buildZigzag(targets.mildLoss, maintainKcal, new Set([0,3,6]));
    const zz1loss = buildZigzag(targets.loss,     maintainKcal, new Set([0,3,6]));
    const zz2mild = buildZigzag(targets.mildLoss, maintainKcal, new Set([2,4]));
    const zz2loss = buildZigzag(targets.loss,     maintainKcal, new Set([1,5]));

    function fillTable(id, a, b){
      const tb = document.querySelector(`#${id} tbody`); tb.innerHTML='';
      for(let i=0;i<7;i++){
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${DAYS[i]}</td><td>${fmt(a[i])}</td><td>${fmt(b[i])}</td>`;
        tb.appendChild(tr);
      }
    }
    fillTable('zz1', zz1mild, zz1loss);
    fillTable('zz2', zz2mild, zz2loss);

    // Activity Table
    const actNow = Number($('#activity').value);
    const tbody = $('#acttbl tbody'); tbody.innerHTML='';
    const bmrKcal = targets.bmr;
    const levels = [1.725,1.9,1.95].filter(m=>m>actNow);
    levels.forEach(m=>{
      const extraPerDay = bmrKcal * (m - actNow);
      const kgPerWeekLoss = (extraPerDay*7)/7700;
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${activityLabels[String(m)]}</td>
                      <td style="color:var(--green); font-weight:700">-${kgPerWeekLoss.toFixed(2)} kg/week</td>`;
      tbody.appendChild(tr);
    });
    if(!levels.length){ tbody.innerHTML = `<tr><td colspan="2" class="muted">You are already at the max activity level!</td></tr>`; }
  }

  function runCalc(){
    const age = Number($('#age').value);
    const gender = document.querySelector('input[name="gender"]:checked')?.value || 'male';
    const resultUnit = $('#resultunit').value;
    const formula = $('#formula').value;

    let heightCm, weightKg;
    // LOGIC FIX: Ensure we read from the currently active unit pane
    if (currentUnit==='us'){
      const ft = Number($('#us-height-ft').value), inch = Number($('#us-height-in').value);
      heightCm = cmFromUS(ft, inch);
      $('#us-height-in').classList.toggle('err', isNaN(inch) || inch<0 || inch>11);
      weightKg = kgFromLb(Number($('#us-weight').value));
    } else if (currentUnit==='metric'){
      heightCm = Number($('#m-height').value);
      weightKg = Number($('#m-weight').value);
    } else {
      // UK Specific Logic
      heightCm = Number($('#o-height').value);
      weightKg = kgFromStLb(Number($('#o-weight-st').value), Number($('#o-weight-lb').value));
    }

    if (isNaN(age) || age<15 || age>80 || !heightCm || heightCm<=0 || !weightKg || weightKg<=0){
      const box = $('#results'); box.classList.remove('hidden');
      box.innerHTML = `<div class="pill" style="border-color: var(--danger); background:#fff1f2; color:#991b1b; display:block; text-align:center"><b>Error:</b> Please check your height and weight inputs.</div>`;
      $('#classic').classList.add('hidden');
      return;
    }

    const bf = $('#bodyfat').value;
    let bmr = (formula==='mifflin') ? bmrMifflin({gender,weightKg,heightCm,age})
            : (formula==='harris')  ? bmrHarris({gender,weightKg,heightCm,age})
            : bmrKatch({weightKg, bodyFatPct: Number(bf)});
            
    if (isNaN(bmr)){
      const box = $('#results'); box.classList.remove('hidden');
      box.innerHTML = `<div class="pill" style="border-color:#fde68a; background:#fffbeb; color:#92400e; display:block; text-align:center"><b>Note:</b> Katch–McArdle requires Body Fat %.</div>`;
      $('#classic').classList.add('hidden');
      return;
    }

    const activity = Number($('#activity').value);
    const tdee = bmr * activity;

    const maintain = Math.round(tdee);
    const mildLoss = Math.max(1000, Math.round(tdee - 250));
    // NHS STRATEGY: Hardcoded 600kcal deficit
    const loss     = Math.max(1000, Math.round(tdee - NHS_DEFICIT));
    const extremeLoss = Math.max(1000, Math.round(tdee - 1000));
    const mildGain = Math.round(tdee + 250);
    const gain     = Math.round(tdee + 500);

    const box = $('#results'); box.classList.remove('hidden');
    const U = OUT_UNITS[resultUnit], unitLabel = resultUnit==='kcal' ? 'kcal' : 'kJ';
    const toOut = n => (resultUnit==='kcal' ? Math.round(n) : Math.round(n*U.factor));
    
    // Scroll to results on mobile
    if(window.innerWidth < 640) {
        setTimeout(()=> box.scrollIntoView({behavior:'smooth', block:'start'}), 100);
    }

    box.innerHTML = `
      <div class="stack">
        <div class="col-12 pill" style="background:#f0f9ff; border-color:#b9e6fe">
            <div class="k" style="color:#0369a1">Maintenance (TDEE)</div>
            <div class="v" style="font-size:1.2em; color:#0c4a6e">${toOut(maintain).toLocaleString()} ${unitLabel}</div>
        </div>
        <div class="col-6 pill"><div class="k">BMR</div><div class="v">${toOut(bmr).toLocaleString()}</div></div>
        <div class="col-6 pill" style="border-color:#86efac; background:#f0fdf4"><div class="k">NHS Loss Goal</div><div class="v" style="color:#166534">${toOut(loss).toLocaleString()}</div></div>
      </div>
    `;

    const targets = { bmr: Math.round(bmr), maintain, mildLoss, loss, extremeLoss, mildGain, gain };
    renderClassic(targets, maintain, resultUnit);
  }

  $('#calcBtn').addEventListener('click', runCalc);

  // Enter key trigger
  $$('#calorie-card input, #calorie-card select').forEach(el=>{
    el.addEventListener('keydown', (e)=>{ if(e.key==='Enter'){ e.preventDefault(); runCalc(); }});
  });

  $('#clearBtn').addEventListener('click', ()=>{
    $('#age').value = 25;
    document.querySelector('input[name="gender"][value="male"]').checked = true;
    $('#activity').value = "1.55";
    $('#formula').value = 'mifflin'; $('#bodyfat').value = ''; $('#bf-wrapper').style.display='none';
    $('#resultunit').value = 'kcal';
    // Reset to defaults
    $('#us-height-ft').value = 5; $('#us-height-in').value = 10; $('#us-weight').value = 165;
    $('#m-height').value = 175; $('#m-weight').value = 70;
    $('#o-height').value = 175; $('#o-weight-st').value = 11; $('#o-weight-lb').value = 0;
    
    $('#results').classList.add('hidden');
    $('#classic').classList.add('hidden');
    $$('#calorie-card input').forEach(i=>i.classList.remove('err'));
  });

  // === CONVERTER LOGIC ===
  const unitToJ = { kcal:4186.8, kJ:1000, J:1, cal:4.184 };
  function convertEnergy(val, from, to){ const v=Number(val); if(isNaN(v)) return NaN; const inJ=v*unitToJ[from]; return inJ/unitToJ[to]; }
  function recalcConverter(){
    const v = Number($('#convValue').value);
    const out = convertEnergy(v, $('#fromUnit').value, $('#toUnit').value);
    if (isNaN(out)){ $('#convOutput').textContent = '—'; return; }
    let p = 4; if(Math.abs(out)>=1000) p=0; if(Math.abs(out)<1) p=6;
    $('#convOutput').textContent = out.toFixed(p).replace(/\.?0+$/,'');
  }
  $('#convCalc').addEventListener('click', recalcConverter);
  $('#convClear').addEventListener('click', ()=>{ $('#convValue').value=1; $('#fromUnit').value='kcal'; $('#toUnit').value='kJ'; recalcConverter(); });
  ['input','change'].forEach(evt=>{
    $('#convValue').addEventListener(evt, recalcConverter);
    $('#fromUnit').addEventListener(evt, recalcConverter);
    $('#toUnit').addEventListener(evt, recalcConverter);
  });
  recalcConverter();

  // Footer year
  $('#year').textContent = new Date().getFullYear();
})();