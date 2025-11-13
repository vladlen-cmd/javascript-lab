let validationState = {
    fullName: false,
    email: false,
    phone: false,
    age: false,
    gender: false,
    membership: false,
    experience: false,
    terms: false
};

const form = document.getElementById('gymForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

document.addEventListener('DOMContentLoaded', function() {
    updateSubmitButton();
});

function validateName() {
    const nameField = document.getElementById('fullName');
    const name = nameField.value.trim();
    const error = document.getElementById('fullNameError');
    
    if (name.length < 2) {
        showError(nameField, error, 'Full name must be at least 2 characters');
        validationState.fullName = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showError(nameField, error, 'Name should only contain letters and spaces');
        validationState.fullName = false;
    } else {
        showSuccess(nameField, error);
        validationState.fullName = true;
    }
    
    updateSubmitButton();
    return validationState.fullName;
}

function validateEmail() {
    const emailField = document.getElementById('email');
    const email = emailField.value.trim();
    const error = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showError(emailField, error, 'Email is required');
        validationState.email = false;
    } else if (!emailRegex.test(email)) {
        showError(emailField, error, 'Please enter a valid email address');
        validationState.email = false;
    } else {
        showSuccess(emailField, error);
        validationState.email = true;
    }
    
    updateSubmitButton();
    return validationState.email;
}

function validatePhone() {
    const phoneField = document.getElementById('phone');
    const phone = phoneField.value.trim();
    const error = document.getElementById('phoneError');
    const phoneRegex = /^\d{10}$/;
    
    if (!phone) {
        showError(phoneField, error, 'Phone number is required');
        validationState.phone = false;
    } else if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
        showError(phoneField, error, 'Phone number must be 10 digits');
        validationState.phone = false;
    } else {
        showSuccess(phoneField, error);
        validationState.phone = true;
    }
    
    updateSubmitButton();
    return validationState.phone;
}

function validateAge() {
    const ageField = document.getElementById('age');
    const age = parseInt(ageField.value);
    const error = document.getElementById('ageError');
    
    if (!age) {
        showError(ageField, error, 'Age is required');
        validationState.age = false;
    } else if (age < 16) {
        showError(ageField, error, 'Minimum age is 16 years');
        validationState.age = false;
    } else if (age > 70) {
        showError(ageField, error, 'Maximum age is 70 years');
        validationState.age = false;
    } else {
        showSuccess(ageField, error);
        validationState.age = true;
    }
    
    updateSubmitButton();
    return validationState.age;
}

function validateGender() {
    const genderField = document.getElementById('gender');
    const gender = genderField.value;
    const error = document.getElementById('genderError');
    
    if (!gender) {
        showError(genderField, error, 'Please select your gender');
        validationState.gender = false;
    } else {
        showSuccess(genderField, error);
        validationState.gender = true;
    }
    
    updateSubmitButton();
    return validationState.gender;
}

function validateMembership() {
    const membershipField = document.getElementById('membership');
    const membership = membershipField.value;
    const error = document.getElementById('membershipError');
    
    if (!membership) {
        showError(membershipField, error, 'Please select a membership type');
        validationState.membership = false;
    } else {
        showSuccess(membershipField, error);
        validationState.membership = true;
    }
    
    updateSubmitButton();
    return validationState.membership;
}

function validateExperience() {
    const experienceField = document.getElementById('experience');
    const experience = experienceField.value;
    const error = document.getElementById('experienceError');
    
    if (!experience) {
        showError(experienceField, error, 'Please select your experience level');
        validationState.experience = false;
    } else {
        showSuccess(experienceField, error);
        validationState.experience = true;
    }
    
    updateSubmitButton();
    return validationState.experience;
}

function validateTerms() {
    const termsField = document.getElementById('terms');
    const error = document.getElementById('termsError');
    
    if (!termsField.checked) {
        showError(termsField, error, 'You must agree to the terms and conditions');
        validationState.terms = false;
    } else {
        showSuccess(termsField, error);
        validationState.terms = true;
    }
    
    updateSubmitButton();
    return validationState.terms;
}

function handleNewsletterChange(checkbox) {
    const output = document.getElementById('newsletterOutput');
    if (checkbox.checked) {
        output.textContent = '✅ You will receive fitness tips and updates!';
        output.style.color = '#4CAF50';
    } else {
        output.textContent = '';
    }
}

function showError(field, errorElement, message) {
    field.classList.remove('valid');
    field.classList.add('invalid');
    field.classList.add('shake');
    errorElement.textContent = message;
    
    setTimeout(() => {
        field.classList.remove('shake');
    }, 500);
}

function showSuccess(field, errorElement) {
    field.classList.remove('invalid');
    field.classList.add('valid');
    errorElement.textContent = '';
}

function clearError(fieldName) {
    const field = document.getElementById(fieldName);
    const error = document.getElementById(fieldName + 'Error');
    
    if (field.classList.contains('invalid')) {
        field.classList.remove('invalid');
        error.textContent = '';
    }
}

function updateSubmitButton() {
    const allValid = Object.values(validationState).every(isValid => isValid);
    
    submitBtn.disabled = !allValid;
    
    if (allValid) {
        formStatus.textContent = '✅ Form is ready to submit!';
        formStatus.className = 'form-status valid';
    } else {
        const invalidCount = Object.values(validationState).filter(isValid => !isValid).length;
        formStatus.textContent = `❌ ${invalidCount} field(s) need to be completed correctly`;
        formStatus.className = 'form-status invalid';
    }
}

function handleSubmit(event) {
    event.preventDefault();
    
    const isFormValid = validateName() && validateEmail() && validatePhone() && 
                       validateAge() && validateGender() && validateMembership() && 
                       validateExperience() && validateTerms();
    
    if (!isFormValid) {
        alert('Please correct all errors before submitting');
        return;
    }
    
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        age: document.getElementById('age').value,
        gender: document.getElementById('gender').value,
        membership: document.getElementById('membership').value,
        experience: document.getElementById('experience').value,
        newsletter: document.getElementById('newsletter').checked
    };
    
    showSuccessMessage(formData);
}

function showSuccessMessage(data) {
    form.style.display = 'none';
    
    const successMessage = document.getElementById('successMessage');
    const membershipDetails = document.getElementById('membershipDetails');
    
    const membershipPrices = {
        'basic': '$30/month',
        'premium': '$50/month',
        'vip': '$80/month'
    };
    
    membershipDetails.innerHTML = `
        <h3>Membership Details</h3>
        <ul>
            <li><strong>Name:</strong> ${data.fullName}</li>
            <li><strong>Email:</strong> ${data.email}</li>
            <li><strong>Phone:</strong> ${data.phone}</li>
            <li><strong>Age:</strong> ${data.age} years</li>
            <li><strong>Gender:</strong> ${data.gender}</li>
            <li><strong>Membership:</strong> ${data.membership.toUpperCase()} - ${membershipPrices[data.membership]}</li>
            <li><strong>Experience:</strong> ${data.experience}</li>
            <li><strong>Newsletter:</strong> ${data.newsletter ? 'Subscribed' : 'Not subscribed'}</li>
        </ul>
    `;
    
    successMessage.classList.remove('hidden');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}