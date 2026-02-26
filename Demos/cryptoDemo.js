import crypto from 'crypto';

//# Hashing
//? this is a method that creates a hash of a string
const hash = crypto.createHash('sha256');
hash.update('password1234');
// console.log(hash.digest('hex'));

//# Salting
//? this is a method that creates a salt for a hash
const salt = crypto.randomBytes(16).toString('hex');
// console.log(salt);

//# Hashing with salt
//? this is a method that creates a hash of a string with a salt
const hashWithSalt = crypto.createHash('sha256');
hashWithSalt.update('password1234' + salt);
// console.log(hashWithSalt.digest('hex'));

//# createCipheriv & createDecipheriv
//? this is a method that creates a cipher of a string
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16); //? initialization vector: random value that is used to ensure that the same message encrypted multiple times will not result in the same encrypted message

const cipher = crypto.createCipheriv(algorithm, key, iv); //? this is a method that creates an encryption object (cipher) of a string
const encrypted = cipher.update('Hi, this is your secret message', 'utf8', 'hex') + cipher.final('hex');
// console.log(encrypted);
// console.log(cipher);

const decipher = crypto.createDecipheriv(algorithm, key, iv); //? this is a method that creates a decryption object (decipher) of a string
const decrypted = decipher.update(encrypted, 'hex', 'utf8') + decipher.final('utf8');
// console.log(decrypted);
// console.log(decipher);
