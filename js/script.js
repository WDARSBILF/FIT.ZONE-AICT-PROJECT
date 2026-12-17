// FitZone Interactive Logic: Nav, BMI Calculator, Schedule Filter & Booking, Plan Modal, Form Validation, Back to Top

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 2. Back to Top Button
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 280) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. BMI Calculator with Visual Meter
  const bmiForm = document.getElementById('bmiForm');
  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const h = parseFloat(document.getElementById('bmiHeight').value);
      const w = parseFloat(document.getElementById('bmiWeight').value);
      const result = document.getElementById('bmiResult');

      if (!h || !w || h <= 0 || w <= 0) {
        result.style.display = 'block';
        result.innerHTML = '<strong>Enter valid positive numbers</strong> for height (cm) and weight (kg).';
        return;
      }

      const bmi = (w / ((h / 100) ** 2)).toFixed(1);
      let category = '';
      let note = '';
      let pct = 50;

      if (bmi < 18.5) {
        category = 'Underweight';
        note = 'Recommended focus: Progressive barbell strength & calorie surplus.';
        pct = 20;
      } else if (bmi < 25) {
        category = 'Normal Weight';
        note = 'Strong baseline. Maintain with balanced strength & conditioning.';
        pct = 48;
      } else if (bmi < 30) {
        category = 'Overweight';
        note = 'Recommended focus: 3x weekly strength + 2x metabolic conditioning.';
        pct = 72;
      } else {
        category = 'Obese';
        note = 'Recommended focus: Guided low-impact coaching & sustainable habits.';
        pct = 92;
      }

      result.style.display = 'block';
      result.innerHTML = `
        <div style="font-family:'Barlow Condensed',sans-serif;font-size:1.6rem;letter-spacing:0.04em;">
          BMI: ${bmi} &mdash; ${category.toUpperCase()}
        </div>
        <div class="bmi-meter"><div class="bmi-meter-fill" style="width:${pct}%"></div></div>
        <div style="font-size:0.9rem;color:#d4d4d8;">${note}</div>
      `;
    });
  }

  // 4. Schedule Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const classCells = document.querySelectorAll('.class-cell');
  if (filterBtns.length && classCells.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        classCells.forEach(cell => {
          if (filter === 'all' || cell.dataset.type === filter) {
            cell.classList.remove('dimmed');
          } else {
            cell.classList.add('dimmed');
          }
        });
      });
    });
  }

  // 5. Schedule Spot Booking (persisted in localStorage)
  const bookBtns = document.querySelectorAll('.book-mini');
  const savedBookings = JSON.parse(localStorage.getItem('fitzone_bookings') || '[]');
  bookBtns.forEach(btn => {
    const id = btn.dataset.classId;
    if (savedBookings.includes(id)) {
      btn.classList.add('booked');
      btn.textContent = 'Booked ✓';
    }
    btn.addEventListener('click', () => {
      const idx = savedBookings.indexOf(id);
      if (idx === -1) {
        savedBookings.push(id);
        btn.classList.add('booked');
        btn.textContent = 'Booked ✓';
      } else {
        savedBookings.splice(idx, 1);
        btn.classList.remove('booked');
        btn.textContent = 'Reserve Spot';
      }
      localStorage.setItem('fitzone_bookings', JSON.stringify(savedBookings));
    });
  });

  // 6. Membership Plan Signup Modal
  const modal = document.getElementById('joinModal');
  const modalClose = document.getElementById('modalClose');
  const planSelect = document.getElementById('modalPlan');
  const modalForm = document.getElementById('modalForm');
  const modalSuccess = document.getElementById('modalSuccess');

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) {
        const chosenPlan = trigger.dataset.plan || 'Pro Access (PKR 13,500/mo)';
        if (planSelect) planSelect.value = chosenPlan;
        if (modalSuccess) modalSuccess.style.display = 'none';
        modal.classList.add('open');
      }
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName').value.trim();
      const email = document.getElementById('modalEmail').value.trim();
      if (name.length < 2 || !email.includes('@')) {
        modalSuccess.style.display = 'block';
        modalSuccess.textContent = 'Please enter a valid name and email address.';
        return;
      }
      modalSuccess.style.display = 'block';
      modalSuccess.textContent = `Welcome, ${name}. Your inquiry for ${planSelect.value} has been saved. Our front desk will reach out shortly.`;
      modalForm.reset();
    });
  }

  // 7. Contact Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const message = document.getElementById('message');

      const nameErr = document.getElementById('nameError');
      const emailErr = document.getElementById('emailError');
      const phoneErr = document.getElementById('phoneError');
      const messageErr = document.getElementById('messageError');
      const successBox = document.getElementById('formSuccess');

      [nameErr, emailErr, phoneErr, messageErr].forEach(el => el.textContent = '');
      successBox.style.display = 'none';

      if (name.value.trim().length < 2) {
        nameErr.textContent = 'Please enter your full name (min 2 characters).';
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        emailErr.textContent = 'Please enter a valid email address.';
        valid = false;
      }

      const digits = phone.value.replace(/\D/g, '');
      if (phone.value.trim() !== '' && digits.length < 7) {
        phoneErr.textContent = 'Phone number must contain at least 7 digits.';
        valid = false;
      }

      if (message.value.trim().length < 10) {
        messageErr.textContent = 'Please enter a message (at least 10 characters).';
        valid = false;
      }

      if (valid) {
        successBox.style.display = 'block';
        successBox.textContent = `Message sent. Thank you, ${name.value.trim()} — our team will reply within 24 hours.`;
        contactForm.reset();
      }
    });
  }
});
