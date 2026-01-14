let photoSrc = "";

function goToForm() {
    document.getElementById("landing").classList.add("hidden");
    document.getElementById("formSection").classList.remove("hidden");
}

function loadPhoto(e) {
    photoSrc = URL.createObjectURL(e.target.files[0]);
}

function generateResume() {
    document.getElementById("formSection").classList.add("hidden");
    document.getElementById("resumeSection").classList.remove("hidden");

    document.getElementById("rPhoto").src = photoSrc;
    document.getElementById("rName").innerText = document.getElementById("name").value;
    document.getElementById("rContact").innerText =
        document.getElementById("phone").value + " | " +
        document.getElementById("email").value;
    document.getElementById("rLinks").innerText =
        document.getElementById("linkedin").value + " | " +
        document.getElementById("github").value;
    document.getElementById("rObjective").innerText =
        document.getElementById("objective").value;

    document.getElementById("rCollege").innerText =
        "College: " + collegeName.value + ", " + collegeAddress.value +
        " | CGPA: " + collegeCgpa.value + " | Year: " + collegeYear.value;

    document.getElementById("rInter").innerText =
        "Intermediate: " + interName.value + ", " + interAddress.value +
        " | CGPA: " + interCgpa.value + " | Year: " + interYear.value;

    document.getElementById("rSchool").innerText =
        "School: " + schoolName.value + ", " + schoolAddress.value +
        " | CGPA: " + schoolCgpa.value + " | Year: " + schoolYear.value;

    // Technical Skills
    let techList = document.getElementById("rSkills");
    techList.innerHTML = "";
    document.getElementById("skills").value.split(",").forEach(skill => {
        let li = document.createElement("li");
        li.innerText = skill.trim();
        techList.appendChild(li);
    });

    // Soft Skills
    let softList = document.getElementById("rSoftSkills");
    softList.innerHTML = "";
    document.getElementById("softSkills").value.split(",").forEach(skill => {
        let li = document.createElement("li");
        li.innerText = skill.trim();
        softList.appendChild(li);
    });

    document.getElementById("rProjects").innerText = projects.value;
    document.getElementById("rCertifications").innerText = certifications.value;
    document.getElementById("rActivities").innerText = activities.value;
}

function downloadPDF() {
    const mode = document.getElementById("mode").value;
    resume.classList.remove("single-page");
    breakPoint.classList.remove("page-break");

    if (mode === "single") resume.classList.add("single-page");
    if (mode === "two") breakPoint.classList.add("page-break");

    window.print();
}
