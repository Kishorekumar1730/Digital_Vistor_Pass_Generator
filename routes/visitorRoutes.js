const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');

// In-memory storage for visitors
const visitors = [];

// Route to render the visitor registration form
router.get('/', (req, res) => {
    res.render('index', { errors: [], formData: {} });
});

// Route to render a specific pass by passId
router.get('/pass/:passId', (req, res) => {
    const visitor = visitors.find(v => v.passId === req.params.passId);
    if (!visitor) {
        return res.status(404).render('error', { 
            status: 404, 
            message: 'Visitor Pass not found. It may have expired or does not exist.' 
        });
    }
    res.render('pass', { visitor });
});

// POST route to accept the form and validate
router.post('/register', async (req, res) => {
    const { visitorName, mobileNumber, emailAddress, purposeOfVisit, personToMeet, visitDate, visitTime } = req.body;
    
    // Server-side validation
    let errors = [];
    
    if (!visitorName || visitorName.trim() === '') errors.push('Visitor Name is required.');
    
    if (!mobileNumber || mobileNumber.trim() === '') {
        errors.push('Mobile Number is required.');
    } else if (!/^[0-9\+\-\s\(\)]+$/.test(mobileNumber)) {
        errors.push('Invalid Mobile Number format.');
    }
    
    if (!emailAddress || emailAddress.trim() === '') {
        errors.push('Email Address is required.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
        errors.push('Invalid Email Address format.');
    }
    
    if (!purposeOfVisit || purposeOfVisit.trim() === '') errors.push('Purpose of Visit is required.');
    if (!personToMeet || personToMeet.trim() === '') errors.push('Person to Meet is required.');
    if (!visitDate || visitDate.trim() === '') errors.push('Visit Date is required.');
    if (!visitTime || visitTime.trim() === '') errors.push('Visit Time is required.');

    const formData = req.body;

    if (errors.length > 0) {
        // If validation fails, render index again with errors and previous data
        return res.render('index', { errors, formData });
    }

    // Generate unique Pass ID
    const datePart = visitDate.replace(/-/g, '');
    let isUnique = false;
    let generatedPassId = '';

    while (!isUnique) {
        const randomPart = Math.floor(1000 + Math.random() * 9000).toString();
        generatedPassId = `VP-${datePart}-${randomPart}`;
        const exists = visitors.find(v => v.passId === generatedPassId);
        if (!exists) {
            isUnique = true;
        }
    }

    // Generate QR Code containing the URL to this specific pass
    const passUrl = req.protocol + '://' + req.get('host') + '/pass/' + generatedPassId;
    let qrCodeImage = '';
    try {
        qrCodeImage = await QRCode.toDataURL(passUrl, {
            errorCorrectionLevel: 'H',
            margin: 1,
            width: 150
        });
    } catch (err) {
        console.error('QR Code generation failed', err);
    }

    // Save visitor temporarily in memory
    const newVisitor = {
        id: Date.now(),
        passId: generatedPassId,
        qrCodeImage: qrCodeImage,
        ...formData
    };
    visitors.push(newVisitor);

    // Redirect to the GET route for this pass
    res.redirect(`/pass/${generatedPassId}`);
});

module.exports = router;
