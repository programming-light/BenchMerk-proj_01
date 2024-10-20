// const fs = require('fs');
// require('dotenv').config();

// const updateEnvFile =(key, value)=> {
//     const envFile = '.env';

//     // Read the .env file
//     const envData = fs.readFileSync(envFile, 'utf8').split('\n');

//     // Find and replace the key-value pair
//     let updatedEnvData = envData.map(line => {
//         if (line.startsWith(key)) {
//             return `${key}=${value}`;
//         } 
//         return line;
//     });

//     // Write the updated .env file
//     fs.writeFileSync(envFile, updatedEnvData.join('\n'), 'utf8');
// }
// module.exports = updateEnvFile;