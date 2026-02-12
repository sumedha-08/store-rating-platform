// const bcrypt = require('bcrypt');

// (async () => {
//   const hash = await bcrypt.hash('Owner@123', 10);
//   console.log(hash);
// })();
const bcrypt = require("bcrypt");

const password = "Admin@123";

bcrypt.hash(password, 10).then((hash) => {
  console.log(hash);
});
