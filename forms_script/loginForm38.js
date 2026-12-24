const prevBtns = document.querySelectorAll('.btn-prev');
const nextBtns = document.querySelectorAll('.btn-next');
const progress = document.getElementById('progress');
const formSteps = document.querySelectorAll('.form-step');
const progressSteps = document.querySelectorAll('.progress-step');

let formStepNum = 0;

nextBtns.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    event.preventDefault();

    const currentStep = formSteps[formStepNum];
    const inputs = currentStep ? currentStep.querySelectorAll('input') : [];

    if (Array.from(inputs).some((input) => !input.checkValidity())) {
      const invalidInput = Array.from(inputs).find((input) => !input.checkValidity());
      invalidInput?.reportValidity();
      return;
    }

    if (formStepNum >= formSteps.length - 1) return;

    formStepNum += 1;
    updateFormSteps();
    updateProgressbar();
  });
});

prevBtns.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    event.preventDefault();

    if (formStepNum <= 0) return;

    formStepNum -= 1;
    updateFormSteps();
    updateProgressbar();
  });
});

function updateFormSteps() {
  formSteps.forEach((formStep) => {
    formStep.classList.remove('form-step-active');
  });

  formSteps[formStepNum]?.classList.add('form-step-active');
}

function updateProgressbar() {
  progressSteps.forEach((progressStep, index) => {
    if (index < formStepNum + 1) {
      progressStep.classList.add('progress-step-active');
    } else {
      progressStep.classList.remove('progress-step-active');
    }
  });

  const progressActive = document.querySelectorAll('.progress-step-active');

  if (progressSteps.length > 1) {
    if (progress) {
      progress.style.width =
      ((progressActive.length - 1) / (progressSteps.length - 1)) * 100 + '%';
    }
  } else {
    if (progress) progress.style.width = '0%';
  }
}

const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

function validatePasswordConfirmation() {
  if (!password || !confirmPassword) return;

  confirmPassword.setCustomValidity(
    password.value !== confirmPassword.value ? 'Passwords do not match.' : '',
  );
}

password?.addEventListener('input', validatePasswordConfirmation);
confirmPassword?.addEventListener('input', validatePasswordConfirmation);

document.querySelector('.form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePasswordConfirmation();

  const form = event.currentTarget;
  if (form.checkValidity()) {
    window.alert('Form submitted successfully.');
  } else {
    form.reportValidity();
  }
});
