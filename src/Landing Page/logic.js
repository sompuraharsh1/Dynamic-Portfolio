document.addEventListener("DOMContentLoaded", function() {
    let registerform = document.getElementById("registerform");
    let loginform = document.getElementById("loginform");
    
    if (registerform) {
      registerform.addEventListener("submit", (e) => {
        e.preventDefault();
        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;
        let confirmpassword = document.getElementById("confirm-password").value;
  
        if (password !== confirmpassword) {
          alert("Password doesn’t match ❌");
        } else {
          localStorage.setItem("username", username);
          localStorage.setItem("password", password);
          alert("Registered Successfully 👍");
          location.assign("./login.html");
        }
      });
    }
  
    if (loginform) {
      loginform.addEventListener("submit", (e) => {
        e.preventDefault();
        let userlogin = document.getElementById("username").value;
        let passwordlogin = document.getElementById("password").value;
        let storedusername = localStorage.getItem("username");
        let storedpass = localStorage.getItem("password");
  
        if (userlogin === storedusername && passwordlogin === storedpass) {
            this.location.assign("./index.html")
          alert("Login Successfully");
          // location.assign("./websiteapi.html")
        } else {
          alert("Credentials not match");
        }
      });
    }
  });



  