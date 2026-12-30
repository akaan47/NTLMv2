const crypto = require('crypto');
const MD4 = require('js-md4');


const secret = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ123456';
const PASSWORD = 'P@ssw0rd';

const NT_HASH = MD4(PASSWORD).toString('hex');


/*
const HMAC_MD5 = crypto
    .createHmac('md5', secret)
    .update(message)
    .digest('hex');

    const crypto = require('crypto');
*/

console.log(NT_HASH);

