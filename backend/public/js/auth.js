/* ============================================================
   NGO BUDDY – AUTH JS (login.html + register.html)
   No dependency on feather-icons
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {

  var isLogin    = !!document.getElementById('loginForm');
  var isRegister = !!document.getElementById('registerForm');

  /* ── Password toggle ──────────────────────────────────── */
  function setupPassToggle(btnId, inputId) {
    var btn   = document.getElementById(btnId);
    var input = document.getElementById(inputId);
    if (!btn || !input) return;
    btn.addEventListener('click', function() {
      if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
      } else {
        input.type = 'password';
        btn.textContent = '👁';
      }
    });
  }

  /* ── Validation helpers ───────────────────────────────── */
  function showError(inputEl, errorEl, msg) {
    if (inputEl) inputEl.classList.add('error');
    if (errorEl) errorEl.textContent = msg;
  }
  function clearError(inputEl, errorEl) {
    if (inputEl) inputEl.classList.remove('error');
    if (errorEl) errorEl.textContent = '';
  }
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  /* ══════════════════════════════════════════════════════════
     LOGIN PAGE
  ══════════════════════════════════════════════════════════ */
  if (isLogin) {
    var form       = document.getElementById('loginForm');
    var emailInput = document.getElementById('email');
    var passInput  = document.getElementById('password');
    var emailError = document.getElementById('emailError');
    var passError  = document.getElementById('passwordError');
    var loginBtn   = document.getElementById('loginBtn');
    var toast      = document.getElementById('authToast');
    var roleLabel  = document.getElementById('roleLabel');
    var roleBtns   = document.querySelectorAll('.role-btn');

    setupPassToggle('togglePass', 'password');

    // Role switcher
    roleBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        roleBtns.forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var role = btn.dataset.role;
        if (roleLabel) roleLabel.textContent =
          role === 'ngo' ? 'NGO' : role.charAt(0).toUpperCase() + role.slice(1);
      });
    });

    // Real-time validation
    if (emailInput) emailInput.addEventListener('input', function() {
      if (isValidEmail(emailInput.value)) clearError(emailInput, emailError);
    });
    if (passInput) passInput.addEventListener('input', function() {
      if (passInput.value.length >= 8) clearError(passInput, passError);
    });

    if (form) form.addEventListener('submit', function(e) {
      e.preventDefault();
      var valid = true;

      clearError(emailInput, emailError);
      clearError(passInput, passError);

      if (!emailInput.value.trim()) {
        showError(emailInput, emailError, 'Email is required.'); valid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Enter a valid email.'); valid = false;
      }
      if (!passInput.value.trim()) {
        showError(passInput, passError, 'Password is required.'); valid = false;
      } else if (passInput.value.length < 8) {
        showError(passInput, passError, 'Min 8 characters.'); valid = false;
      }
      if (!valid) return;

      // Simulate loading
      var btnText   = loginBtn.querySelector('.btn-text');
      var btnLoader = loginBtn.querySelector('.btn-loader');
      if (btnText)   btnText.classList.add('hidden');
      if (btnLoader) btnLoader.classList.remove('hidden');
      loginBtn.disabled = true;

      setTimeout(function() {
        if (btnText)   btnText.classList.remove('hidden');
        if (btnLoader) btnLoader.classList.add('hidden');
        loginBtn.disabled = false;

        if (toast) toast.classList.remove('hidden');

        var activeRole = (document.querySelector('.role-btn.active') || {}).dataset || {};
        setTimeout(function() {
          if ((activeRole.role || 'donor') === 'ngo') {
            window.location.href = 'dashboard-ngo.html';
          } else {
            window.location.href = 'needs-board.html';
          }
        }, 1500);
      }, 1800);
    });
  }

  /* ══════════════════════════════════════════════════════════
     REGISTER PAGE
  ══════════════════════════════════════════════════════════ */
  if (isRegister) {
    var selectedRole = 'donor';
    var step1El   = document.getElementById('step1');
    var step2El   = document.getElementById('step2');
    var step3El   = document.getElementById('step3');
    var nextBtn   = document.getElementById('nextStep1');
    var regForm   = document.getElementById('registerForm');
    var ngoFields = document.getElementById('ngoFields');
    var regBtn    = document.getElementById('registerBtn');
    var psFill    = document.getElementById('psFill');
    var psLabel   = document.getElementById('psLabel');

    setupPassToggle('toggleRegPass', 'regPassword');

    // Role card selection
    document.querySelectorAll('.reg-role-card').forEach(function(card) {
      card.addEventListener('click', function() {
        document.querySelectorAll('.reg-role-card').forEach(function(c) { c.classList.remove('active'); });
        card.classList.add('active');
        selectedRole = card.dataset.role;
        // sync left panel
        document.querySelectorAll('.arc-card').forEach(function(a) { a.classList.remove('active'); });
        var match = document.querySelector('.arc-card[data-role="' + selectedRole + '"]');
        if (match) match.classList.add('active');
      });
    });

    // Step helper
    function goToStep(n) {
      [step1El, step2El, step3El].forEach(function(el, idx) {
        if (el) el.classList.toggle('hidden', idx + 1 !== n);
      });
      document.querySelectorAll('.si-step').forEach(function(s, idx) {
        s.classList.remove('active', 'done');
        if (idx + 1 < n)  s.classList.add('done');
        if (idx + 1 === n) s.classList.add('active');
      });
      document.querySelectorAll('.si-line').forEach(function(l, idx) {
        l.classList.toggle('done', idx + 1 < n);
      });
    }

    // Step 1 → Step 2
    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        goToStep(2);
        if (ngoFields) ngoFields.classList.toggle('hidden', selectedRole !== 'ngo');
      });
    }

    // Password strength
    var regPassInput = document.getElementById('regPassword');
    if (regPassInput && psFill && psLabel) {
      regPassInput.addEventListener('input', function() {
        var val = regPassInput.value;
        var strength = 0;
        if (val.length >= 8)          strength++;
        if (/[A-Z]/.test(val))        strength++;
        if (/[0-9]/.test(val))        strength++;
        if (/[^A-Za-z0-9]/.test(val)) strength++;

        var pcts   = ['0%','25%','50%','75%','100%'];
        var colors = ['','#EF4444','#F59E0B','#3B82F6','#10B981'];
        var labels = ['Enter a password','Weak 😬','Fair 🙂','Good 👍','Strong 💪'];

        psFill.style.width      = pcts[strength];
        psFill.style.background = colors[strength] || '';
        psLabel.textContent     = labels[strength];
        psLabel.style.color     = colors[strength] || 'var(--gray-400)';
      });
    }

    // Register form submit
    if (regForm) {
      regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var valid = true;

        var firstName    = document.getElementById('firstName');
        var firstNameErr = document.getElementById('firstNameError');
        clearError(firstName, firstNameErr);
        if (firstName && !firstName.value.trim()) {
          showError(firstName, firstNameErr, 'First name is required.'); valid = false;
        }

        var regEmail    = document.getElementById('regEmail');
        var regEmailErr = document.getElementById('regEmailError');
        clearError(regEmail, regEmailErr);
        if (regEmail && !regEmail.value.trim()) {
          showError(regEmail, regEmailErr, 'Email is required.'); valid = false;
        } else if (regEmail && !isValidEmail(regEmail.value)) {
          showError(regEmail, regEmailErr, 'Enter a valid email.'); valid = false;
        }

        var regPass    = document.getElementById('regPassword');
        var regPassErr = document.getElementById('regPasswordError');
        clearError(regPass, regPassErr);
        if (regPass && !regPass.value.trim()) {
          showError(regPass, regPassErr, 'Password is required.'); valid = false;
        } else if (regPass && regPass.value.length < 8) {
          showError(regPass, regPassErr, 'Min 8 characters.'); valid = false;
        }

        var termsBox = document.getElementById('terms');
        var termsErr = document.getElementById('termsError');
        clearError(null, termsErr);
        if (termsBox && !termsBox.checked) {
          showError(null, termsErr, 'You must accept the terms.'); valid = false;
        }

        if (!valid) return;

        var btnText   = regBtn ? regBtn.querySelector('.btn-text')   : null;
        var btnLoader = regBtn ? regBtn.querySelector('.btn-loader')  : null;
        if (btnText)   btnText.classList.add('hidden');
        if (btnLoader) btnLoader.classList.remove('hidden');
        if (regBtn) regBtn.disabled = true;

        setTimeout(function() {
          goToStep(3);
        }, 1800);
      });
    }
  }

});
