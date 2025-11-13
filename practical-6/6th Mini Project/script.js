function validateEmail() {
    const emailInput = document.getElementById('emailInput');
    const output = document.getElementById('emailOutput');
    const email = emailInput.value.trim();
    const emailRegex = /^([a-zA-Z0-9._%-]+)@([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})$/;
    
    if (emailRegex.test(email)) {
        const matches = email.match(emailRegex);
        const username = matches[1];
        const domain = matches[2];
        const tld = matches[3];
        
        output.innerHTML = `
            <p class="valid">✅ Valid email address!</p>
            <ul>
                <li><strong>Full Email:</strong> ${email}</li>
                <li><strong>Username:</strong> ${username}</li>
                <li><strong>Domain:</strong> ${domain}</li>
                <li><strong>Top Level Domain:</strong> ${tld}</li>
                <li><strong>Domain Length:</strong> ${domain.length} characters</li>
                <li><strong>Has Numbers in Username:</strong> ${/\d/.test(username) ? 'Yes' : 'No'}</li>
            </ul>
        `;
    } else {
        output.innerHTML = `<p class="invalid">❌ Invalid email format!</p>`;
    }
}

function countVowels() {
    const vowelInput = document.getElementById('vowelInput');
    const output = document.getElementById('vowelOutput');
    const text = vowelInput.value;

    const vowelRegex = /[aeiouAEIOU]/g;
    const vowels = text.match(vowelRegex) || [];

    const vowelCounts = {
        a: (text.match(/[aA]/g) || []).length,
        e: (text.match(/[eE]/g) || []).length,
        i: (text.match(/[iI]/g) || []).length,
        o: (text.match(/[oO]/g) || []).length,
        u: (text.match(/[uU]/g) || []).length
    };
    
    output.innerHTML = `
        <h4>Vowel Analysis:</h4>
        <p><strong>Total vowels:</strong> ${vowels.length}</p>
        <p><strong>Total characters:</strong> ${text.length}</p>
        <p><strong>Vowel percentage:</strong> ${((vowels.length / text.length) * 100).toFixed(1)}%</p>
        <ul>
            <li>A: ${vowelCounts.a}</li>
            <li>E: ${vowelCounts.e}</li>
            <li>I: ${vowelCounts.i}</li>
            <li>O: ${vowelCounts.o}</li>
            <li>U: ${vowelCounts.u}</li>
        </ul>
        <p><strong>Vowels found:</strong> [${vowels.join(', ')}]</p>
    `;
}

function reverseText() {
    const reverseInput = document.getElementById('reverseInput');
    const output = document.getElementById('reverseOutput');
    const text = reverseInput.value;
    
    const charReverse = text.split('').reverse().join('');
    const wordReverse = text.split(' ').reverse().join(' ');
    const sentenceReverse = text.split('.').reverse().join('.').trim();
    
    const wordOnlyReverse = text.replace(/\b\w+\b/g, function(word) {
        return word.split('').reverse().join('');
    });
    
    output.innerHTML = `
        <h4>Text Reversal Results:</h4>
        <p><strong>Original:</strong> "${text}"</p>
        <p><strong>Character Reverse:</strong> "${charReverse}"</p>
        <p><strong>Word Order Reverse:</strong> "${wordReverse}"</p>
        <p><strong>Each Word Reversed:</strong> "${wordOnlyReverse}"</p>
        <p><strong>Sentence Order Reverse:</strong> "${sentenceReverse}"</p>
        <p><strong>Original Length:</strong> ${text.length} characters</p>
        <p><strong>Word Count:</strong> ${text.split(/\s+/).filter(word => word.length > 0).length} words</p>
    `;
}

window.addEventListener('DOMContentLoaded', function() {
    validateEmail();
    countVowels();
    reverseText();
});