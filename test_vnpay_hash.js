// Test VNPay Hash Generation
const crypto = require('crypto');

// VNPay credentials từ APP XEM PHIM
const secretKey = 'PWTVPXDRCHITWPEYQASMOLNVGZCBAZGU';

// Test data giống như Java code
const vnp_Params = {
    vnp_Version: '2.1.0',
    vnp_Command: 'pay',
    vnp_TmnCode: '8LEQ9RXM',
    vnp_Amount: '10000000', // 100,000 VND * 100
    vnp_CurrCode: 'VND',
    vnp_TxnRef: 'ORDER1_7311732780_123456',
    vnp_OrderInfo: 'Thanh toan yeu cau dich vu 1',
    vnp_OrderType: 'other',
    vnp_Locale: 'vn',
    vnp_ReturnUrl: 'http://localhost:7232/CRM/vnpay-callback',
    vnp_IpAddr: '127.0.0.1',
    vnp_CreateDate: '20251108144500',
    vnp_ExpireDate: '20251108154500'
};

// Sort params
const sortedKeys = Object.keys(vnp_Params).sort();

// Build hash data (không encode)
const hashDataParts = [];
sortedKeys.forEach(key => {
    const value = vnp_Params[key];
    if (value !== null && value !== undefined && value !== '') {
        hashDataParts.push(`${key}=${value}`);
    }
});

const hashData = hashDataParts.join('&');

// Create HMAC SHA512
const hmac = crypto.createHmac('sha512', secretKey);
const hash = hmac.update(Buffer.from(hashData, 'utf-8')).digest('hex');

console.log('=== VNPAY HASH TEST ===');
console.log('Secret Key:', secretKey);
console.log('Hash Data:', hashData);
console.log('Hash:', hash);
console.log('Hash Length:', hash.length);

