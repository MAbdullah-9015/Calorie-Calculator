(function() {
  'use strict';

  // ===== CONFIGURATION =====
  const NHS_DEFICIT = 600;
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const CALORIES_PER_KG = 7700;

  // ===== DOM HELPERS =====
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  // ===== STATE =====
  let currentStep = 1;
  let currentUnit = 'metric';
  let formData = {
    gender: 'male',
    age: 30,
    heightCm: 175,
    weightKg: 70,
    activity: 1.55,
    formula: 'mifflin',
    bodyFat: null,
    resultUnit: 'kcal'
  };

  // ===== UNIT CONVERSIONS =====
  const cmFromFeetInches = (ft, inches) => (Number(ft) || 0) * 30.48 + (Number(inches) || 0) * 2.54;
  const kgFromLbs = (lbs) => (Number(lbs) || 0) * 0.45359237;
  const kgFromStonesLbs = (st, lbs) => (Number(st) || 0) * 6.35029318 + (Number(lbs) || 0) * 0.45359237;

  // ===== BMR FORMULAS =====
  const bmrMifflin = ({ gender, weightKg, heightCm, age }) => {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + (gender === 'male' ? 5 : -161);
  };

  const bmrHarris = ({ gender, weightKg, heightCm, age }) => {
    if (gender === 'male') {
      return 88.362 + 13.397 * weightKg + 4.799 * heightCm - 5.677 * age;
    }
    return 447.593 + 9.247 * weightKg + 3.098 * heightCm - 4.330 * age;
  };

  const bmrKatch = ({ weightKg, bodyFat }) => {
    if (bodyFat === null || bodyFat === undefined || bodyFat === '') return NaN;
    const leanMass = weightKg * (1 - Number(bodyFat) / 100);
    return 370 + 21.6 * leanMass;
  };

  // ===== RESULT UNIT CONVERSION =====
  const toResultUnit = (kcal, unit) => {
    if (unit === 'kJ') return Math.round(kcal * 4.1868);
    return Math.round(kcal);
  };

  const getUnitLabel = (unit) => unit === 'kJ' ? 'kJ' : 'kcal';

  // ===== STEP NAVIGATION =====
  function updateProgress() {
    const fill = $('.progress-bar__fill');
    const percent = (currentStep / 3) * 100;
    fill.style.width = `${percent}%`;
  }

  function showStep(step) {
    currentStep = step;
    
    // Update sections
    $$('.form-section').forEach(section => {
      section.classList.remove('active');
    });
    const activeSection = $(`#step-${step}`);
    if (activeSection) {
      activeSection.classList.add('active');
    }

    // Update step header
    const titles = {
      1: { title: 'Basic Information', desc: 'Tell us about yourself' },
      2: { title: 'Body Measurements', desc: 'Enter your height and weight' },
      3: { title: 'Activity & Settings', desc: 'Customize your calculation' }
    };
    
    if (titles[step]) {
      $('.step-header__title').textContent = titles[step].title;
      $('.step-header__desc').textContent = titles[step].desc;
    }

    updateProgress();
    updateNavButtons();
  }

  function updateNavButtons() {
    const backBtn = $('#btn-back');
    const nextBtn = $('#btn-next');
    
    // Back button visibility
    if (currentStep === 1) {
      backBtn.classList.add('hidden');
    } else {
      backBtn.classList.remove('hidden');
    }

    // Next button text
    if (currentStep === 3) {
      nextBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
        Calculate
      `;
      nextBtn.classList.remove('btn-primary');
      nextBtn.classList.add('btn-success');
    } else {
      nextBtn.innerHTML = `
        Continue
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      `;
      nextBtn.classList.add('btn-primary');
      nextBtn.classList.remove('btn-success');
    }
  }

  function nextStep() {
    if (!validateCurrentStep()) return;
    
    if (currentStep < 3) {
      showStep(currentStep + 1);
    } else {
      calculate();
    }
  }

  function prevStep() {
    if (currentStep > 1) {
      showStep(currentStep - 1);
    }
  }

  // ===== VALIDATION =====
  function validateCurrentStep() {
    clearErrors();
    let isValid = true;

    if (currentStep === 1) {
      const age = Number($('#input-age').value);
      if (isNaN(age) || age < 15 || age > 80) {
        showError('#input-age', 'Please enter an age between 15 and 80');
        isValid = false;
      }
    }

    if (currentStep === 2) {
      const heightCm = getHeightCm();
      const weightKg = getWeightKg();

      if (isNaN(heightCm) || heightCm < 100 || heightCm > 250) {
        if (currentUnit === 'metric') {
          showError('#input-height-cm', 'Please enter a valid height');
        } else if (currentUnit === 'imperial') {
          showError('#input-height-ft', 'Please enter a valid height');
        } else {
          showError('#input-height-cm-uk', 'Please enter a valid height');
        }
        isValid = false;
      }

      if (isNaN(weightKg) || weightKg < 30 || weightKg > 300) {
        if (currentUnit === 'metric') {
          showError('#input-weight-kg', 'Please enter a valid weight');
        } else if (currentUnit === 'imperial') {
          showError('#input-weight-lbs', 'Please enter a valid weight');
        } else {
          showError('#input-weight-st', 'Please enter a valid weight');
        }
        isValid = false;
      }
    }

    return isValid;
  }

  function showError(selector, message) {
    const input = $(selector);
    if (input) {
      input.classList.add('error');
    }
  }

  function clearErrors() {
    $$('.form-input.error').forEach(el => el.classList.remove('error'));
  }

  // ===== DATA COLLECTION =====
  function getHeightCm() {
    if (currentUnit === 'metric') {
      return Number($('#input-height-cm').value);
    } else if (currentUnit === 'imperial') {
      const ft = Number($('#input-height-ft').value);
      const inches = Number($('#input-height-in').value);
      return cmFromFeetInches(ft, inches);
    } else {
      return Number($('#input-height-cm-uk').value);
    }
  }

  function getWeightKg() {
    if (currentUnit === 'metric') {
      return Number($('#input-weight-kg').value);
    } else if (currentUnit === 'imperial') {
      return kgFromLbs(Number($('#input-weight-lbs').value));
    } else {
      const st = Number($('#input-weight-st').value);
      const lbs = Number($('#input-weight-lbs-uk').value);
      return kgFromStonesLbs(st, lbs);
    }
  }

  function collectFormData() {
    formData.gender = document.querySelector('input[name="gender"]:checked')?.value || 'male';
    formData.age = Number($('#input-age').value) || 30;
    formData.heightCm = getHeightCm();
    formData.weightKg = getWeightKg();
    formData.activity = Number($('#select-activity').value) || 1.55;
    formData.formula = $('#select-formula').value || 'mifflin';
    formData.bodyFat = $('#input-bodyfat').value ? Number($('#input-bodyfat').value) : null;
    formData.resultUnit = $('#select-result-unit').value || 'kcal';
  }

  // ===== CALCULATION =====
  function calculate() {
    collectFormData();

    let bmr;
    if (formData.formula === 'mifflin') {
      bmr = bmrMifflin(formData);
    } else if (formData.formula === 'harris') {
      bmr = bmrHarris(formData);
    } else {
      bmr = bmrKatch(formData);
    }

    if (isNaN(bmr)) {
      alert('Please enter your body fat percentage for the Katch-McArdle formula.');
      return;
    }

    const tdee = bmr * formData.activity;
    const results = {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      mildLoss: Math.max(1200, Math.round(tdee - 250)),
      nhsLoss: Math.max(1200, Math.round(tdee - NHS_DEFICIT)),
      extremeLoss: Math.max(1200, Math.round(tdee - 1000)),
      mildGain: Math.round(tdee + 250),
      gain: Math.round(tdee + 500)
    };

    displayResults(results);
  }

  // ===== DISPLAY RESULTS =====
  function displayResults(results) {
    const unit = formData.resultUnit;
    const label = getUnitLabel(unit);

    // Hide form, show results
    $$('.form-section').forEach(s => s.classList.remove('active'));
    $('.step-header').classList.add('hidden');
    $('.form-nav').classList.add('hidden');
    $('.progress-bar').classList.add('hidden');
    $('.results').classList.add('active');

    // Hero section
    $('#result-tdee-value').textContent = toResultUnit(results.tdee, unit).toLocaleString();
    $('#result-tdee-unit').textContent = label;

    // Result cards
    $('#result-bmr').textContent = `${toResultUnit(results.bmr, unit).toLocaleString()} ${label}`;
    $('#result-mild-loss').textContent = `${toResultUnit(results.mildLoss, unit).toLocaleString()} ${label}`;
    $('#result-nhs-loss').textContent = `${toResultUnit(results.nhsLoss, unit).toLocaleString()} ${label}`;
    $('#result-extreme-loss').textContent = `${toResultUnit(results.extremeLoss, unit).toLocaleString()} ${label}`;
    $('#result-mild-gain').textContent = `${toResultUnit(results.mildGain, unit).toLocaleString()} ${label}`;

    // Build zigzag tables
    buildZigzagTables(results, unit, label);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== ZIGZAG LOGIC =====
  function buildZigzag(targetKcal, highKcal, highDays) {
    const step = 25;
    const totalDays = 7;
    const lowDaysCount = totalDays - highDays.size;
    
    let lowValue = (totalDays * targetKcal - highDays.size * highKcal) / lowDaysCount;
    lowValue = Math.round(lowValue / step) * step;

    const schedule = Array(7).fill(lowValue);
    highDays.forEach(i => schedule[i] = highKcal);

    // Balance
    const targetSum = totalDays * targetKcal;
    let currentSum = schedule.reduce((a, b) => a + b, 0);
    let delta = Math.round(targetSum - currentSum);
    
    const lowIndices = [...Array(7).keys()].filter(i => !highDays.has(i));
    let j = 0;
    while (Math.abs(delta) >= step && j < 50) {
      const idx = lowIndices[j % lowIndices.length];
      schedule[idx] += Math.sign(delta) * step;
      currentSum = schedule.reduce((a, b) => a + b, 0);
      delta = Math.round(targetSum - currentSum);
      j++;
    }

    return schedule;
  }

  function buildZigzagTables(results, unit, label) {
    const zz1NHS = buildZigzag(results.nhsLoss, results.tdee, new Set([0, 3, 6]));
    const zz2NHS = buildZigzag(results.nhsLoss, results.tdee, new Set([2, 4]));

    const tbody1 = $('#zigzag-table-1 tbody');
    const tbody2 = $('#zigzag-table-2 tbody');

    tbody1.innerHTML = '';
    tbody2.innerHTML = '';

    for (let i = 0; i < 7; i++) {
      const row1 = document.createElement('tr');
      row1.innerHTML = `<td>${DAYS[i]}</td><td>${toResultUnit(zz1NHS[i], unit).toLocaleString()} ${label}</td>`;
      tbody1.appendChild(row1);

      const row2 = document.createElement('tr');
      row2.innerHTML = `<td>${DAYS[i]}</td><td>${toResultUnit(zz2NHS[i], unit).toLocaleString()} ${label}</td>`;
      tbody2.appendChild(row2);
    }
  }

  // ===== RESET / RECALCULATE =====
  function resetCalculator() {
    $('.results').classList.remove('active');
    $('.step-header').classList.remove('hidden');
    $('.form-nav').classList.remove('hidden');
    $('.progress-bar').classList.remove('hidden');
    showStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== UNIT TABS =====
  function initUnitTabs() {
    $$('.unit-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const unit = tab.dataset.unit;
        currentUnit = unit;

        // Update active tab
        $$('.unit-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Show correct input fields
        $$('[data-unit-pane]').forEach(pane => {
          pane.classList.toggle('hidden', pane.dataset.unitPane !== unit);
        });
      });
    });
  }

  // ===== ACCORDION TOGGLES =====
  function initAccordions() {
    $$('.details-toggle').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const section = toggle.closest('.details-section');
        section.classList.toggle('open');
      });
    });

    $$('.faq-question').forEach(question => {
      question.addEventListener('click', () => {
        const item = question.closest('.faq-item');
        item.classList.toggle('open');
      });
    });
  }

  // ===== BODY FAT FIELD TOGGLE =====
  function initFormulaSelect() {
    const formulaSelect = $('#select-formula');
    const bodyFatGroup = $('#bodyfat-group');

    if (formulaSelect && bodyFatGroup) {
      formulaSelect.addEventListener('change', () => {
        bodyFatGroup.classList.toggle('hidden', formulaSelect.value !== 'katch');
      });
    }
  }

  // ===== INITIALIZATION =====
  function init() {
    // Navigation buttons
    $('#btn-next').addEventListener('click', nextStep);
    $('#btn-back').addEventListener('click', prevStep);

    // Recalculate button
    $('.recalculate-btn')?.addEventListener('click', resetCalculator);

    // Initialize components
    initUnitTabs();
    initAccordions();
    initFormulaSelect();

    // Set initial state
    showStep(1);

    // Footer year
    const yearEl = $('#footer-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    // Enter key support
    $$('.form-input, .form-select').forEach(el => {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          nextStep();
        }
      });
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
