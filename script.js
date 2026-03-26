const roleSkills = {
    frontend: ["html", "css", "javascript", "react", "git", "responsive design"],
    backend: ["node", "express", "mongodb", "sql", "api", "authentication"],
    fullstack: ["html", "css", "javascript", "react", "node", "mongodb", "api"],
    datascience: ["python", "pandas", "numpy", "machine learning", "statistics", "sql"]
  };
  
  function analyzeResume() {
    const text = document.getElementById("resumeInput").value.toLowerCase();
    const role = document.getElementById("jobRole").value;
  
    if (!text.trim()) {
      alert("Paste your resume first.");
      return;
    }
  
    const skills = roleSkills[role];
    const detected = [];
    const missing = [];
  
    skills.forEach(skill => {
      if (text.includes(skill)) {
        detected.push(skill);
      } else {
        missing.push(skill);
      }
    });
  
    const score = Math.round((detected.length / skills.length) * 100);
  
    displayResults(score, detected, missing);
  }
  
  function displayResults(score, detected, missing) {
    document.getElementById("result").classList.remove("hidden");
  
    document.getElementById("score").innerText = score;
  
    const detectedList = document.getElementById("detectedSkills");
    const missingList = document.getElementById("missingSkills");
    const suggestionList = document.getElementById("suggestions");
  
    detectedList.innerHTML = "";
    missingList.innerHTML = "";
    suggestionList.innerHTML = "";
  
    detected.forEach(skill => {
      detectedList.innerHTML += `<li>${skill}</li>`;
    });
  
    missing.forEach(skill => {
      missingList.innerHTML += `<li>${skill}</li>`;
      suggestionList.innerHTML += `<li>Learn ${skill} through projects or courses</li>`;
    });
  
    generateAdvancedSuggestions(score, missing);
  }
  
  function generateAdvancedSuggestions(score, missing) {
    const suggestionList = document.getElementById("suggestions");
  
    if (score < 40) {
      suggestionList.innerHTML += `<li>Your resume is weak. Build 2-3 strong projects.</li>`;
    } else if (score < 70) {
      suggestionList.innerHTML += `<li>Improve missing skills and add real-world experience.</li>`;
    } else {
      suggestionList.innerHTML += `<li>Good profile. Focus on optimization and portfolio.</li>`;
    }
  
    if (!missing.includes("projects")) {
      suggestionList.innerHTML += `<li>Add measurable achievements in projects.</li>`;
    }
  
    suggestionList.innerHTML += `<li>Use action verbs (Built, Developed, Optimized).</li>`;
    suggestionList.innerHTML += `<li>Keep resume ATS-friendly (simple formatting).</li>`;
  }
