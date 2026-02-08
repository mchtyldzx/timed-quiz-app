const bcrypt = require("bcryptjs");
const db = require("./database");

async function createAdmin() {
  const email = "admin@quiz.com";
  const password = "admin123";
  const name = "Admin";

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO users (email, password, name, is_admin) VALUES (?, ?, ?, ?)",
      [email, hashedPassword, name, 1],
      function (err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            console.log("Admin user already exists");
            // Try to update existing user to admin
            db.run(
              "UPDATE users SET is_admin = 1 WHERE email = ?",
              [email],
              function (updateErr) {
                if (updateErr) {
                  console.error("Error:", updateErr);
                } else {
                  console.log(" Existing user promoted to admin");
                  console.log(`Email: ${email}`);
                }
                db.close();
              },
            );
          } else {
            console.error("Error:", err);
            db.close();
          }
        } else {
          console.log("Admin user created successfully!");
          console.log(`Email: ${email}`);
          console.log(`Password: ${password}`);
          console.log("\nUse these credentials to login.");
          db.close();
        }
      },
    );
  } catch (error) {
    console.error("Error:", error);
    db.close();
  }
}

// Wait for database to initialize
setTimeout(() => {
  createAdmin();
}, 1000);
