import React, { useState } from "react";
import "./App.css";

function App() {
  const [nationality, setNationality] = useState("");
  const [college, setCollege] = useState("");

  const degreePrograms = {
    "College of Engineering and Architecture": [
      "BS Architecture",
      "BS Chemical Engineering",
      "BS Civil Engineering",
      "BS Computer Engineering",
      "BS Electrical Engineering",
      "BS Electronics Engineering",
      "BS Industrial Engineering",
      "BS Mechanical Engineering",
    ],
    "College of Computer Studies": [
      "BS Computer Science",
      "BS Data Science and Analytics",
      "BS Entertainment and Multimedia Computing",
      "BS Information Technology",
    ],
    "College of Business Education": [
      "BS Accountancy",
      "BS Accounting Information System",
      "BS Business Administration",
      "Financial Management",
      "Human Resource Management",
    ],
    "College of Arts": ["Bachelor of Arts in Political Science"],
    Graduate: [
      "Doctor in Information Technology",
      "Doctor of Engineering (Computer Engineering)",
      "Doctor of Philosophy in Computer Science",
      "Master in Information Systems",
      "Master in Information Technology",
      "Master of Science in Computer Science",
    ],
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const email = form.email.value;
    if (!email.includes("@")) {
      alert("Please enter a valid email with '@'");
      return;
    }

    const mobile = form.mobile.value;
    if (!/^\d{11}$/.test(mobile)) {
      alert("Mobile number must be exactly 11 digits");
      return;
    }

    const landline = form.landline.value;
    if (landline && !/^\d{8}$/.test(landline)) {
      alert("Landline must be exactly 8 digits if provided");
      return;
    }

    const zip = form.zip.value;
    if (!/^\d{4}$/.test(zip)) {
      alert("Zip code must be exactly 4 digits");
      return;
    }

    alert("Registration Submitted Successfully!");
    form.reset();
    setCollege("");
    setNationality("");
  };

  // Prevent typing non-numeric characters
  const handleNumericInput = (e, maxLength) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) {
      e.preventDefault();
    }
    if (value.length > maxLength) {
      e.preventDefault();
    }
  };

  return (
    <div className="container">
      <h1>University Adornado Digital Registration</h1>

      <form onSubmit={handleSubmit}>

        {/* PERSONAL INFORMATION */}
        <fieldset>
          <legend><h2>Personal Information</h2></legend>
          <div className="grid-4">
            <div><label>First Name</label><input type="text" name="firstName" required /></div>
            <div><label>Middle Name</label><input type="text" name="middleName" /></div>
            <div><label>Last Name</label><input type="text" name="lastName" required /></div>
            <div><label>Suffix</label><input type="text" name="suffix" /></div>
          </div>

          <div className="grid-3">
            <div><label>Date of Birth</label><input type="date" name="dob" onKeyDown={(e)=>e.preventDefault()} required /></div>
            <div>
              <label>Gender</label>
              <select name="gender" required>
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Non-binary</option>
              </select>
            </div>
            <div>
              <label>Nationality</label>
              <select
                name="nationality"
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                required
              >
                <option value="">Select</option>
                <option>Filipino</option>
                <option>American</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {nationality === "Other" && (
            <div>
              <label>Specify Nationality</label>
              <input type="text" name="otherNationality" required />
            </div>
          )}

          <div><label>Religion</label><input type="text" name="religion" /></div>
        </fieldset>

        {/* CONTACT DETAILS */}
        <fieldset>
          <legend><h2>Contact Details</h2></legend>
          <div className="grid-3">
            <div><label>Email Address</label><input type="email" name="email" required /></div>
            <div>
              <label>Mobile Number</label>
              <input
                type="text"
                name="mobile"
                maxLength="11"
                onInput={(e) => handleNumericInput(e, 11)}
                required
              />
            </div>
            <div>
              <label>Landline</label>
              <input
                type="text"
                name="landline"
                maxLength="8"
                onInput={(e) => handleNumericInput(e, 8)}
              />
            </div>
          </div>

          <div className="grid-5">
            <div><label>Street</label><input type="text" name="street" required /></div>
            <div><label>Barangay</label><input type="text" name="barangay" required /></div>
            <div><label>City</label><input type="text" name="city" required /></div>
            <div><label>Province</label><input type="text" name="province" required /></div>
            <div>
              <label>Zip Code</label>
              <input
                type="text"
                name="zip"
                maxLength="4"
                onInput={(e) => handleNumericInput(e, 4)}
                required
              />
            </div>
          </div>
        </fieldset>

        {/* ACADEMIC HISTORY */}
        <fieldset>
          <legend><h2>Academic History</h2></legend>
          <h3>Grade School</h3>
          <div className="grid-3">
            <div><label>School Name</label><input type="text" name="gsName" required /></div>
            <div><label>Year Graduated</label><input type="number" min="1900" max="2026" name="gsYear" required /></div>
            <div><label>School Address</label><input type="text" name="gsAddress" required /></div>
          </div>

          <h3>Junior High School</h3>
          <div className="grid-3">
            <div><label>School Name</label><input type="text" name="jhsName" required /></div>
            <div><label>Year Graduated</label><input type="number" min="1900" max="2026" name="jhsYear" required /></div>
            <div><label>School Address</label><input type="text" name="jhsAddress" required /></div>
          </div>

          <h3>Senior High School</h3>
          <div className="grid-4">
            <div><label>School Name</label><input type="text" name="shsName" required /></div>
            <div><label>Year Graduated</label><input type="number" min="1900" max="2026" name="shsYear" required /></div>
            <div><label>Grade Average</label><input type="number" step="0.01" name="shsGrade" required /></div>
            <div><label>School Address</label><input type="text" name="shsAddress" required /></div>
          </div>
        </fieldset>

        {/* ENROLLMENT CHOICES */}
        <fieldset>
          <legend><h2>Enrollment Choices</h2></legend>
          <div>
            <label>Academic Level</label><br />
            <input type="radio" name="level" value="Undergraduate" required /> Undergraduate
            <input type="radio" name="level" value="Graduate" /> Graduate
          </div>

          <div>
            <label>Semester</label><br />
            <input type="radio" name="semester" value="1st Semester" required /> 1st Semester
            <input type="radio" name="semester" value="2nd Semester" /> 2nd Semester
          </div>

          <div>
            <label>Campus</label><br />
            <input type="radio" name="campus" value="Manila" required /> Manila
            <input type="radio" name="campus" value="Quezon City" /> Quezon City
          </div>

          <div>
            <label>College Department</label>
            <select
              name="college"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              required
            >
              <option value="">Select Department</option>
              <option>College of Engineering and Architecture</option>
              <option>College of Computer Studies</option>
              <option>College of Business Education</option>
              <option>College of Arts</option>
              <option>Graduate</option>
            </select>
          </div>

          {/* Show Degree Program only if College selected */}
          {college && (
            <div>
              <label>Degree Program</label>
              <select name="degreeProgram" required>
                <option value="">Select Program</option>
                {degreePrograms[college].map((program) => (
                  <option key={program}>{program}</option>
                ))}
              </select>
            </div>
          )}
        </fieldset>

        <button type="submit">Submit Registration</button>
      </form>
    </div>
  );
}

export default App;
