class CBTApp {
  constructor(fullname, email, password, matricNumber, examDate, score = 0) {
    this.fullname = fullname;
    this.email = email;
    this.password = password;
    this.matricNumber = matricNumber;
    this.examDate = examDate;
    this.score = score;
    this.allTesters = [];
    this.isLoggedIn = false;
  }

  // login(email, password, matricNumber) {
  //   if (
  //     this.email === email &&
  //     this.password === password &&
  //     this.matricNumber
  //   ) {
  //     this.isLoggedIn = true;
  //     return {
  //       success: true,
  //       message: `Welcome ${this.fullname}, you are logged in!`,
  //     };
  //   } else {
  //     return { success: false, message: "Invalid email or password" };
  //   }
  // }

  recordtesters(fullname, email, matricNumber, examDate, score) {
    let history = {
      fullname,
      email,
      matricNumber,
      examDate: new Date().toLocaleString(),
      score,
    };
    this.allTesters.push(history);
  }

  showResult() {
    if (!this.isLoggedIn) {
      return { success: false, message: "Please login first" };
    }
    if (this.score === null) {
      return { success: false, message: "No test taken yet" };
    }
    return {
      success: true,
      message: `Your result: ${this.score}/${this.questions.length}`,
    };
  }
}

function signup() {
  let fullname = document.getElementById("fullname").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let warningMsg = document.getElementById("warningMsg");
  let message = document.getElementById("message");

  if (!fullname || !email || !password) {
    warningMsg.style.display = "block";
  } else {
    warningMsg.style.display = "none";
    let examiners = displayExaminers();

    if (examiners.some((e) => e.email === email)) {
      // some check if an array contains a word and it will return true or false,
      message.innerHTML = "Email Already in use";
      message.style.color = "red";
      // alert("Email already in use");
      return;
    }

    let matricNumber =
      "EST" + "/" + "2025" + "/" + Math.floor(23 + Math.random() * 90);
    console.log(matricNumber);
    let examDate = new Date().toLocaleDateString();

    let cbtUser = new CBTApp(fullname, email, password, matricNumber);
    examiners.push(cbtUser);
    localStorage.setItem("cbtUsers", JSON.stringify(examiners));
    window.location.href = "details.html";
  }
}
const displayExaminers = () => {
  let examiners = JSON.parse(localStorage.getItem("cbtUsers")) || [];
  return examiners.map(
    (e) =>
      new CBTApp(
        e.fullname,
        e.email,
        e.password,
        e.matricNumber,
        e.examDate,
        e.score,
        e.allTesters,
        e.isLoggedIn
      )
  );
};

if (window.location.pathname.endsWith("/details.html")) {
  let matricNum = document.getElementById("matric");
  let fullname =  document.getElementById("fullname");
  
  let examiners = displayExaminers();

  if (examiners.length > 0) {
    let lastUser = examiners[examiners.length - 1];
    matricNum.innerHTML = `Matric Number: ${lastUser.matricNumber}`;
    fullname.innerHTML = `Name: ${lastUser.fullname}`;

  
  }
}

const login = () => {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let matricNumber = document.getElementById("matricNumber").value;
  let warningMsg = document.getElementById("warningMsg");

  let examiners = displayExaminers();

  let currentExaminer = examiners.find(
    (e) =>
      e.email === email &&
      e.password === password &&
      e.matricNumber === matricNumber
  );
  console.log(currentExaminer);
  

  if (!currentExaminer) {
     console.log("No match found!");
    warningMsg.style.display = "block";
  } else {
     console.log("Match found:", currentExaminer);
    warningMsg.style.display = "none";
    localStorage.setItem(
      "currentExaminerDetails",
      JSON.stringify(currentExaminer)
    );
    window.location.href = "details.html";
  }
};








// localStorage.clear()
