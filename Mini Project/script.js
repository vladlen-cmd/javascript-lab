let donations = [];
let totalAmount = 0;
let db = null;

/*Dynamic Content Updates: Real-time statistics display using getElementById() 
and textContent */
/*Element Creation: Dynamic donation list generation using 
createElement() and appendChild()*/

async function initDatabase() {
    try {
        const SQL = await initSqlJs({
            locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
        });
        
        const savedDb = localStorage.getItem('donationDatabase');
        if (savedDb) {
            const uint8Array = new Uint8Array(JSON.parse(savedDb));
            db = new SQL.Database(uint8Array);
            console.log('Database loaded from localStorage');
        } else {
            db = new SQL.Database();
            createTables();
            console.log('New database created');
        }
        loadDonationsFromDB();
        updateStats();
        
    } catch (error) {
        console.error('Database initialization failed:', error);
        loadSampleData();
        updateStats();
    }
}

function createTables() {
    if (!db) return;
    
    db.run(`
        CREATE TABLE IF NOT EXISTS donations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            amount REAL NOT NULL,
            date TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    
    db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    
    const donationCount = db.exec("SELECT COUNT(*) as count FROM donations")[0];
    if (donationCount && donationCount.values[0][0] === 0) {
        insertSampleData();
    }
    
    saveDatabase();
}

function saveDatabase() {
    if (!db) return;
    
    try {
        const data = db.export();
        const buffer = Array.from(data);
        localStorage.setItem('donationDatabase', JSON.stringify(buffer));
        console.log('Database saved to localStorage');
    } catch (error) {
        console.error('Failed to save database:', error);
    }
}

/*addEventListener('submit', handler) for donation and contact forms*/
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupForms();
    initDatabase();
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
        });
    });
}
function showDonationForm() {
    const formContainer = document.getElementById('donation-form-container');
    formContainer.style.display = 'block';
}

function hideDonationForm() {
    const formContainer = document.getElementById('donation-form-container');
    formContainer.style.display = 'none';
}
function setupForms() {
    const donationForm = document.getElementById('donation-form');
    donationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('donor-name').value;
        const email = document.getElementById('donor-email').value;
        const amount = parseFloat(document.getElementById('donation-amount').value);
        
        if (name && email && amount > 0) {
            processDonation(name, email, amount);
        }
    });
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;
        
        if (name && email && message) {
            processContactForm(name, email, message);
        }
    });
}

/*Event Prevention: preventDefault() to handle 
form submissions without page reload*/
function processDonation(name, email, amount) {
    if (db) {
        try {
            db.run(
                "INSERT INTO donations (name, email, amount, date) VALUES (?, ?, ?, ?)",
                [name, email, amount, new Date().toLocaleDateString()]
            );
            saveDatabase();
            console.log('Donation saved to database');
            
            loadDonationsFromDB();
        } catch (error) {
            console.error('Failed to save donation:', error);
            saveDonationToArray(name, email, amount);
        }
    } else {
        saveDonationToArray(name, email, amount);
    }
    
    updateStats();
    updateDonationsList();
    showSuccessMessage('Thank you for your donation!');
    hideDonationForm();
    document.getElementById('donation-form').reset();
}

function saveDonationToArray(name, email, amount) {
    const donation = {
        id: Date.now(),
        name: name,
        email: email,
        amount: amount,
        date: new Date().toLocaleDateString()
    };
    donations.unshift(donation);
    totalAmount += amount;
}
function processContactForm(name, email, message) {
    if (db) {
        try {
            db.run(
                "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
                [name, email, message]
            );
            saveDatabase();
            console.log('Contact message saved to database');
        } catch (error) {
            console.error('Failed to save contact message:', error);
        }
    }
    
    showSuccessMessage('Message sent successfully!');
    document.getElementById('contact-form').reset();
}
function updateStats() {
    if (db) {
        try {
            const countResult = db.exec("SELECT COUNT(*) as count FROM donations");
            const sumResult = db.exec("SELECT COALESCE(SUM(amount), 0) as total FROM donations");
            
            const donationCount = countResult[0] ? countResult[0].values[0][0] : 0;
            const totalFromDB = sumResult[0] ? sumResult[0].values[0][0] : 0;
            
            document.getElementById('total-donations').textContent = donationCount;
            document.getElementById('total-amount').textContent = totalFromDB.toLocaleString() + ' ₹';
        } catch (error) {
            console.error('Failed to get stats from database:', error);
            document.getElementById('total-donations').textContent = donations.length;
            document.getElementById('total-amount').textContent = totalAmount.toLocaleString() + ' ₹';
        }
    } else {
        document.getElementById('total-donations').textContent = donations.length;
        document.getElementById('total-amount').textContent = totalAmount.toLocaleString() + ' ₹';
    }
}
function updateDonationsList() {
    const donationsList = document.getElementById('donations-list');
    donationsList.innerHTML = '';
    const recentDonations = donations.slice(0, 5);
    
    if (recentDonations.length === 0) {
        donationsList.innerHTML = '<p>No donations yet. Be the first to make a difference!</p>';
        return;
    }
    
    recentDonations.forEach(donation => {
        const donationElement = document.createElement('div');
        donationElement.className = 'donation-item';
        
        donationElement.innerHTML = `
            <div class="donor-info">
                <h4>${donation.name}</h4>
                <p>${donation.date}</p>
            </div>
            <div class="donation-amount">${donation.amount.toLocaleString()} ₹</div>
        `;
        
        donationsList.appendChild(donationElement);
    });
}

/*Data Retrieval: Loading saved data on page refresh 
with localStorage.getItem()*/

function showSuccessMessage(message) {
    const successElement = document.getElementById('success-message');
    const successText = document.getElementById('success-text');
    
    successText.textContent = message;
    successElement.style.display = 'block';
    setTimeout(() => {
        successElement.style.display = 'none';
    }, 3000);
}
function loadDonationsFromDB() {
    if (!db) return;
    
    try {
        const result = db.exec("SELECT id, name, email, amount, date FROM donations ORDER BY id DESC");
        
        donations = [];
        totalAmount = 0;
        
        if (result[0]) {
            result[0].values.forEach(row => {
                const donation = {
                    id: row[0],
                    name: row[1],
                    email: row[2],
                    amount: row[3],
                    date: row[4]
                };
                donations.push(donation);
                totalAmount += donation.amount;
            });
        }
        
        updateDonationsList();
        console.log(`Loaded ${donations.length} donations from database`);
    } catch (error) {
        console.error('Failed to load donations from database:', error);
    }
}

/*Data Persistence: Storing donations 
locally using localStorage.setItem()

Data Deserialization: Parsing stored data back to objects 
using JSON.parse()*/

function insertSampleData() {
    if (!db) return;
    
    const sampleDonations = [
        ["Rahul Sharma", "rahul@email.com", 250, "10/20/2025"],
        ["Anya Singh", "anya@email.com", 1000, "10/29/2025"],
        ["Riya Gupta", "riya@email.com", 5000, "10/28/2025"],
        ["Sita Devi", "sita@email.com", 3000, "10/27/2025"]
    ];
    
    try {
        sampleDonations.forEach(donation => {
            db.run(
                "INSERT INTO donations (name, email, amount, date) VALUES (?, ?, ?, ?)",
                donation
            );
        });
        console.log('Sample data inserted into database');
    } catch (error) {
        console.error('Failed to insert sample data:', error);
    }
}

/*JSON Serialization: Converting objects to strings for storage 
using JSON.stringify()*/

function loadSampleData() {
    const sampleDonations = [
        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul@email.com",
            amount: 250,
            date: "10/20/2025"
        },
        {
            id: 2,
            name: "Anya Singh",
            email: "anya@email.com",
            amount: 1000,
            date: "10/29/2025"
        },
        {
            id: 3,
            name: "Riya Gupta",
            email: "riya@email.com",
            amount: 5000,
            date: "10/28/2025"
        },
        {
            id: 4,
            name: "Sita Devi",
            email: "sita@email.com",
            amount: 3000,
            date: "10/27/2025"
        }
    ];
    sampleDonations.forEach(donation => {
        donations.push(donation);
        totalAmount += donation.amount;
    });
    updateDonationsList();
}

/*Array Methods: forEach(), reduce(), filter() for data manipulation*/