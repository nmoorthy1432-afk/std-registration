import React, { useMemo, useState, useEffect } from 'react';

const initialStudentForm = {
  fullName: '',
  dob: '',
  gender: '',
  contactNumber: '',
  email: '',
  studentId: '',
  course: '',
  year: '',
  previousEducation: '',
  previousEducationPercentage: '',
  permanentAddress: '',
  currentAddress: '',
  emergencyContactName: '',
  emergencyContactNumber: '',
  bloodGroup: '',
  nationality: '',
  idProof: '',
  guardianType: '',
  guardianName: '',
  guardianOccupation: '',
  guardianContact: '',
  username: '',
  password: '',
  confirmPassword: '',
  photo: '',
  certificates: '',
  termsAccepted: false,
};

const initialTeacherForm = { username: '', password: '' };
const initialStudentLoginForm = { username: '', password: '' };
const initialSignupForm = { registeredNo: '', password: '' };
const initialChangePasswordForm = { oldPassword: '', newPassword: '' };

const STORAGE_KEY = 'registeredStudents';

function App() {
  const [page, setPage] = useState('home');
  const [form, setForm] = useState(initialStudentForm);
  const [teacherForm, setTeacherForm] = useState(initialTeacherForm);
  const [studentLoginForm, setStudentLoginForm] = useState(initialStudentLoginForm);
  const [signupForm, setSignupForm] = useState(initialSignupForm);
  const [changePasswordForm, setChangePasswordForm] = useState(initialChangePasswordForm);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');
  const [students, setStudents] = useState([]);
  const [teacherLoggedIn, setTeacherLoggedIn] = useState(false);
  const [loggedStudent, setLoggedStudent] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const backgroundImage =
    'https://images.shiksha.com/mediadata/images/1750315363phpZQYZvl.jpeg';

  const courseOptions = useMemo(
    () => ['CSE', 'CSD', 'CSM', 'AI&ML', 'ECE', 'EEE', 'MECH', 'CIVIL', 'CYBER SECURITY'],
    []
  );
  const yearOptions = useMemo(() => ['I', 'II', 'III', 'IV'], []);
  const genderOptions = useMemo(() => ['Male', 'Female', 'Other'], []);
  const guardianOptions = useMemo(() => ['Guardian', 'Parent'], []);
  const previousEducationOptions = useMemo(() => ['Intermediate', 'Diploma'], []);
  const guardianOccupationOptions = useMemo(
    () => [
      'Business / Entrepreneur',
      'Farmer / Agriculture',
      'Teacher / Professor',
      'Doctor / Healthcare Professional',
      'Engineer / IT Professional',
      'Lawyer / Legal Professional',
      'Skilled Worker (Electrician, Mechanic, Technician, etc.)',
      'Unskilled Worker (Daily Wage, Laborer, etc.)',
      'Homemaker',
      'Retired',
      'Other',
    ],
    []
  );

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setStudents(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const styles = {
    app: {
      minHeight: '100vh',
      fontFamily: 'Inter, Arial, sans-serif',
      backgroundImage: `url('${backgroundImage}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      position: 'relative',
    },
    topMenu: { position: 'absolute', top: 16, left: 16, zIndex: 20 },
    topRightMenu: {
      position: 'absolute',
      top: 16,
      right: 16,
      zIndex: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    backTopButton: {
      padding: '10px 14px',
      border: 'none',
      borderRadius: '12px',
      background: 'rgba(17, 24, 39, 0.92)',
      color: '#fff',
      cursor: 'pointer',
      boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
    },
    menuButton: {
      padding: '10px 14px',
      border: 'none',
      borderRadius: '12px',
      background: 'rgba(17, 24, 39, 0.92)',
      color: '#fff',
      cursor: 'pointer',
      boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
    },
    teacherButton: {
      padding: '10px 14px',
      border: 'none',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
      color: '#fff',
      cursor: 'pointer',
      boxShadow: '0 6px 16px rgba(79,70,229,0.3)',
    },
    studentButton: {
      padding: '10px 14px',
      border: 'none',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #059669, #16a34a)',
      color: '#fff',
      cursor: 'pointer',
      boxShadow: '0 6px 16px rgba(5,150,105,0.25)',
    },
    menuBox: {
      marginTop: 8,
      background: 'rgba(255,255,255,0.98)',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 10px 24px rgba(0,0,0,0.18)',
      minWidth: '190px',
    },
    menuItem: {
      width: '100%',
      padding: '12px 14px',
      border: 'none',
      background: 'transparent',
      textAlign: 'left',
      cursor: 'pointer',
      color: '#111827',
    },
    overlay: {
      minHeight: '100vh',
      background: 'linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.62))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box',
    },
    homeBox: { textAlign: 'center', color: '#fff', maxWidth: '920px', width: '100%', padding: '8px' },
    homeCard: {
      background: 'rgba(0, 0, 0, 0.46)',
      padding: '34px',
      borderRadius: '22px',
      backdropFilter: 'blur(8px)',
      boxShadow: '0 16px 40px rgba(0,0,0,0.25)',
      border: '1px solid rgba(255,255,255,0.12)',
    },
    title: { fontSize: '48px', margin: '0 0 12px', letterSpacing: '1px' },
    subtitle: { fontSize: '18px', marginBottom: '22px', lineHeight: 1.7, color: '#e5e7eb' },
    button: {
      padding: '12px 22px',
      border: 'none',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #4f46e5, #2563eb)',
      color: '#fff',
      fontSize: '16px',
      cursor: 'pointer',
      margin: '8px',
      boxShadow: '0 8px 18px rgba(37,99,235,0.28)',
    },
    dangerButton: {
      padding: '8px 12px',
      border: 'none',
      borderRadius: '10px',
      background: '#dc2626',
      color: '#fff',
      cursor: 'pointer',
    },
    editButton: {
      padding: '8px 12px',
      border: 'none',
      borderRadius: '10px',
      background: '#0f766e',
      color: '#fff',
      cursor: 'pointer',
      marginRight: '8px',
    },
    formWrap: {
      width: '100%',
      maxWidth: '980px',
      color: '#fff',
      background: 'rgba(0, 0, 0, 0.42)',
      padding: '30px',
      borderRadius: '22px',
      backdropFilter: 'blur(8px)',
      boxShadow: '0 16px 40px rgba(0,0,0,0.25)',
      maxHeight: '90vh',
      overflowY: 'auto',
      border: '1px solid rgba(255,255,255,0.12)',
      position: 'relative',
    },
    input: {
      width: '100%',
      padding: '12px 14px',
      marginBottom: '14px',
      border: '1px solid rgba(255,255,255,0.35)',
      borderRadius: '12px',
      outline: 'none',
      fontSize: '14px',
      boxSizing: 'border-box',
      background: 'rgba(255,255,255,0.96)',
      color: '#111',
    },
    fileInput: {
      width: '100%',
      padding: '12px 14px',
      marginBottom: '6px',
      border: '1px solid rgba(255,255,255,0.35)',
      borderRadius: '12px',
      outline: 'none',
      fontSize: '14px',
      boxSizing: 'border-box',
      background: 'rgba(255,255,255,0.96)',
      color: '#111',
    },
    fileLabel: { display: 'block', marginBottom: '14px', color: '#d1d5db', fontSize: '13px' },
    select: {
      width: '100%',
      padding: '12px 14px',
      marginBottom: '14px',
      border: '1px solid rgba(255,255,255,0.35)',
      borderRadius: '12px',
      outline: 'none',
      fontSize: '14px',
      boxSizing: 'border-box',
      background: 'rgba(255,255,255,0.96)',
      color: '#111',
    },
    textarea: {
      width: '100%',
      padding: '12px 14px',
      marginBottom: '14px',
      border: '1px solid rgba(255,255,255,0.35)',
      borderRadius: '12px',
      outline: 'none',
      fontSize: '14px',
      boxSizing: 'border-box',
      background: 'rgba(255,255,255,0.96)',
      color: '#111',
      minHeight: '96px',
      resize: 'vertical',
    },
    heading: { margin: '0 0 18px', textAlign: 'center', fontSize: '28px' },
    success: {
      marginTop: '16px',
      padding: '12px',
      borderRadius: '12px',
      background: 'rgba(34, 197, 94, 0.18)',
      color: '#dcfce7',
      textAlign: 'center',
    },
    error: {
      marginTop: '12px',
      padding: '12px',
      borderRadius: '12px',
      background: 'rgba(239, 68, 68, 0.18)',
      color: '#fee2e2',
      textAlign: 'center',
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '14px',
      color: '#fff',
      fontSize: '14px',
    },
    formGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' },
    sectionTitle: {
      margin: '20px 0 10px',
      fontSize: '18px',
      color: '#fff',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
      paddingBottom: '6px',
    },
    tableWrap: { width: '100%', overflowX: 'auto', borderRadius: '14px', marginTop: '16px' },
    table: { width: '100%', borderCollapse: 'collapse', background: 'rgba(255,255,255,0.97)', color: '#111' },
    th: { border: '1px solid #e5e7eb', padding: '12px', background: '#eef2ff', textAlign: 'left', whiteSpace: 'nowrap' },
    td: { border: '1px solid #e5e7eb', padding: '12px', verticalAlign: 'top' },
    pill: {
      display: 'inline-block',
      padding: '6px 10px',
      borderRadius: '999px',
      background: 'rgba(255,255,255,0.12)',
      color: '#fff',
      fontSize: '12px',
      marginTop: '10px',
    },
    studentCard: {
      background: 'rgba(255,255,255,0.97)',
      color: '#111',
      borderRadius: '16px',
      padding: '18px',
      marginTop: '18px',
      boxShadow: '0 10px 24px rgba(0,0,0,0.15)',
    },
    profileImage: {
      width: '140px',
      height: '140px',
      borderRadius: '16px',
      objectFit: 'cover',
      border: '3px solid #4f46e5',
      marginBottom: '14px',
    },
    detailGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '10px',
      marginTop: '12px',
    },
    detailItem: {
      padding: '10px 12px',
      border: '1px solid #e5e7eb',
      borderRadius: '10px',
      background: '#f9fafb',
    },
  };

  const goBack = () => {
    setShowMenu(false);
    setPage('home');
    setMessage('');
  };

  const updateForm = (e) => {
    const { name, value, type, checked, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'file' ? files?.[0]?.name || '' : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = [
      'fullName', 'dob', 'gender', 'contactNumber', 'email', 'studentId', 'course', 'year',
      'previousEducation', 'previousEducationPercentage', 'permanentAddress', 'emergencyContactName',
      'emergencyContactNumber', 'bloodGroup', 'nationality', 'idProof', 'guardianType', 'guardianName',
      'guardianOccupation', 'guardianContact', 'username', 'password', 'confirmPassword',
    ];
    for (const field of requiredFields) {
      if (!String(form[field]).trim()) return setMessage('Please fill all required student fields.');
    }
    if (!form.termsAccepted) return setMessage('Please accept terms and conditions.');
    if (form.password !== form.confirmPassword) return setMessage('Password and confirm password must match.');

    const next = editingStudent !== null
      ? students.map((s, i) => (i === editingStudent ? form : s))
      : [...students, form];

    setStudents(next);
    setMessage(editingStudent !== null ? 'Student details updated successfully!' : 'Registration submitted successfully!');
    setSubmitted(true);
    setEditingStudent(null);
    setForm(initialStudentForm);
    setPage('home');
  };

  const handleTeacherLogin = (e) => {
    e.preventDefault();
    if (!teacherForm.username.trim() || !teacherForm.password.trim()) return setMessage('Please enter username and password.');
    if (teacherForm.username !== teacherForm.password) return setMessage('For teacher login, username and password must be same.');
    setTeacherLoggedIn(true);
    setMessage('Teacher login successful.');
    setPage('teacher');
  };

  const handleStudentLogin = (e) => {
    e.preventDefault();
    const found = students.find(
      (s) => s.username === studentLoginForm.username && s.password === studentLoginForm.password
    );
    if (!found) return setMessage('Invalid student username or password.');
    setLoggedStudent(found);
    setMessage('Student login successful.');
    setPage('student');
  };

  const handleEditLoggedStudent = () => {
    const index = students.findIndex((s) => s.username === loggedStudent.username && s.password === loggedStudent.password);
    if (index !== -1) {
      setEditingStudent(index);
      setForm(students[index]);
      setPage('register');
    }
  };

  const handleDeleteStudent = (indexToDelete) => {
    setStudents((prev) => prev.filter((_, index) => index !== indexToDelete));
    setMessage('Student details deleted successfully.');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!signupForm.registeredNo.trim() || !signupForm.password.trim()) return setMessage('Please fill sign in details.');
    setMessage('Sign in successful.');
    setPage('home');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!changePasswordForm.oldPassword.trim() || !changePasswordForm.newPassword.trim()) return setMessage('Please fill both password fields.');
    setMessage('Password changed successfully.');
    setPage('home');
  };

  const resetAndGoHome = () => {
    setPage('home');
    setMessage('');
  };

  if (page === 'student') {
    return (
      <div style={styles.app}>
        <button style={styles.backTopButton} onClick={resetAndGoHome}>Back</button>
        <div style={styles.overlay}>
          <div style={styles.formWrap}>
            <h2 style={styles.heading}>Student Details</h2>
            <p style={{ textAlign: 'center', marginBottom: '16px' }}>Welcome, {loggedStudent?.fullName}</p>

            {loggedStudent && (
              <div style={styles.studentCard}>
                {loggedStudent.photo ? (
                  <img
                    src={loggedStudent.photo}
                    alt="Student"
                    style={styles.profileImage}
                  />
                ) : (
                  <div
                    style={{
                      ...styles.profileImage,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#e5e7eb',
                      color: '#6b7280',
                      fontWeight: 'bold',
                    }}
                  >
                    No Image
                  </div>
                )}

                <div style={styles.detailGrid}>
                  <div style={styles.detailItem}><b>Name:</b> {loggedStudent.fullName}</div>
                  <div style={styles.detailItem}><b>Email:</b> {loggedStudent.email}</div>
                  <div style={styles.detailItem}><b>Username:</b> {loggedStudent.username}</div>
                  <div style={styles.detailItem}><b>Course:</b> {loggedStudent.course}</div>
                  <div style={styles.detailItem}><b>Year:</b> {loggedStudent.year}</div>
                  <div style={styles.detailItem}><b>Contact:</b> {loggedStudent.contactNumber}</div>
                  <div style={styles.detailItem}><b>Gender:</b> {loggedStudent.gender}</div>
                  <div style={styles.detailItem}><b>Blood Group:</b> {loggedStudent.bloodGroup}</div>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <button style={styles.editButton} onClick={handleEditLoggedStudent}>Edit Details</button>
                  <button style={styles.button} onClick={resetAndGoHome}>Back</button>
                </div>
              </div>
            )}

            {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'teacher') {
    return (
      <div style={styles.app}>
        <button style={styles.backTopButton} onClick={resetAndGoHome}>Back</button>
        <div style={styles.overlay}>
          <div style={styles.formWrap}>
            <h2 style={styles.heading}>Teacher Login</h2>
            {!teacherLoggedIn ? (
              <form onSubmit={handleTeacherLogin}>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="Username"
                  value={teacherForm.username}
                  onChange={(e) => setTeacherForm({ ...teacherForm, username: e.target.value })}
                />
                <input
                  style={styles.input}
                  type="password"
                  placeholder="Password"
                  value={teacherForm.password}
                  onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                />
                <button style={styles.button} type="submit">Login</button>
                <button style={styles.button} type="button" onClick={resetAndGoHome}>Back</button>
              </form>
            ) : (
              <>
                <h3 style={styles.heading}>Registered Students</h3>
                <div style={styles.tableWrap}>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th style={styles.th}>Name</th>
                        <th style={styles.th}>Username</th>
                        <th style={styles.th}>Password</th>
                        <th style={styles.th}>Course</th>
                        <th style={styles.th}>Email</th>
                        <th style={styles.th}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.length > 0 ? (
                        students.map((student, index) => (
                          <tr key={index}>
                            <td style={styles.td}>{student.fullName}</td>
                            <td style={styles.td}>{student.username}</td>
                            <td style={styles.td}>{student.password}</td>
                            <td style={styles.td}>{student.course}</td>
                            <td style={styles.td}>{student.email}</td>
                            <td style={styles.td}>
                              <button style={styles.dangerButton} onClick={() => handleDeleteStudent(index)}>
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td style={styles.td} colSpan="6">No students registered yet.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <button style={styles.button} type="button" onClick={resetAndGoHome}>Back</button>
              </>
            )}
            {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'home') {
    return (
      <div style={styles.app}>
        <div style={styles.topMenu}>
          <button style={styles.menuButton} onClick={() => setShowMenu((v) => !v)}>Menu</button>
          {showMenu && (
            <div style={styles.menuBox}>
              <button style={styles.menuItem} onClick={() => { setPage('signup'); setShowMenu(false); }}>Sign In</button>
              <button style={styles.menuItem} onClick={() => { setPage('changePassword'); setShowMenu(false); }}>Change Password</button>
            </div>
          )}
        </div>

        <div style={styles.topRightMenu}>
          <button style={styles.teacherButton} onClick={() => setPage('teacher')}>Teacher Login</button>
          <button style={styles.studentButton} onClick={() => setPage('studentLogin')}>Student Login</button>
        </div>

        <div style={styles.overlay}>
          <div style={styles.homeBox}>
            <div style={styles.homeCard}>
              <h1 style={styles.title}>Welcome</h1>
              <p style={styles.subtitle}>
                Start your registration process with a clean, fast, and student-friendly interface.
              </p>
              <div style={styles.pill}>Secure · Simple · Responsive</div>
              <div style={{ marginTop: '18px' }}>
                <button style={styles.button} onClick={() => setPage('register')}>
                  Start Registration
                </button>
              </div>
            </div>
            {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'studentLogin') {
    return (
      <div style={styles.app}>
        <button style={styles.backTopButton} onClick={resetAndGoHome}>Back</button>
        <div style={styles.overlay}>
          <div style={styles.formWrap}>
            <h2 style={styles.heading}>Student Login</h2>
            <form onSubmit={handleStudentLogin}>
              <input
                style={styles.input}
                type="text"
                placeholder="Username"
                value={studentLoginForm.username}
                onChange={(e) => setStudentLoginForm({ ...studentLoginForm, username: e.target.value })}
              />
              <input
                style={styles.input}
                type="password"
                placeholder="Password"
                value={studentLoginForm.password}
                onChange={(e) => setStudentLoginForm({ ...studentLoginForm, password: e.target.value })}
              />
              <button style={styles.button} type="submit">Login</button>
              <button style={styles.button} type="button" onClick={resetAndGoHome}>Back</button>
            </form>
            {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'signup') {
    return (
      <div style={styles.app}>
        <button style={styles.backTopButton} onClick={resetAndGoHome}>Back</button>
        <div style={styles.overlay}>
          <div style={styles.formWrap}>
            <h2 style={styles.heading}>Sign In</h2>
            <form onSubmit={handleSignup}>
              <input
                style={styles.input}
                type="text"
                name="registeredNo"
                placeholder="Registered No"
                value={signupForm.registeredNo}
                onChange={(e) => setSignupForm({ ...signupForm, registeredNo: e.target.value })}
              />
              <input
                style={styles.input}
                type="password"
                name="password"
                placeholder="Password"
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
              />
              <button style={styles.button} type="submit">Sign In</button>
              <button style={styles.button} type="button" onClick={resetAndGoHome}>Back</button>
            </form>
            {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'changePassword') {
    return (
      <div style={styles.app}>
        <button style={styles.backTopButton} onClick={resetAndGoHome}>Back</button>
        <div style={styles.overlay}>
          <div style={styles.formWrap}>
            <h2 style={styles.heading}>Change Password</h2>
            <form onSubmit={handleChangePassword}>
              <input
                style={styles.input}
                type="password"
                placeholder="Old Password"
                value={changePasswordForm.oldPassword}
                onChange={(e) => setChangePasswordForm({ ...changePasswordForm, oldPassword: e.target.value })}
              />
              <input
                style={styles.input}
                type="password"
                placeholder="New Password"
                value={changePasswordForm.newPassword}
                onChange={(e) => setChangePasswordForm({ ...changePasswordForm, newPassword: e.target.value })}
              />
              <button style={styles.button} type="submit">Update Password</button>
              <button style={styles.button} type="button" onClick={resetAndGoHome}>Back</button>
            </form>
            {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <div style={styles.overlay}>
        <div style={styles.formWrap}>
          <h2 style={styles.heading}>{editingStudent !== null ? 'Edit Student Registration' : 'Student Registration Form'}</h2>
          <form onSubmit={handleSubmit}>
            <div style={styles.sectionTitle}>Basic Information</div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="text" name="fullName" placeholder="Full Name" value={form.fullName} onChange={updateForm} />
              <input style={styles.input} type="date" name="dob" placeholder="Date of Birth" value={form.dob} onChange={updateForm} />
              <select style={styles.select} name="gender" value={form.gender} onChange={updateForm}>
                <option value="">Select Gender</option>
                {genderOptions.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              <input style={styles.input} type="tel" name="contactNumber" placeholder="Contact Number" value={form.contactNumber} onChange={updateForm} />
            </div>
            <input style={styles.input} type="email" name="email" placeholder="Email Address" value={form.email} onChange={updateForm} />

            <div style={styles.sectionTitle}>Academic Details</div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="text" name="studentId" placeholder="Student ID / Roll Number" value={form.studentId} onChange={updateForm} />
              <select style={styles.select} name="course" value={form.course} onChange={updateForm}>
                <option value="">Select Course / Program</option>
                {courseOptions.map((course) => <option key={course} value={course}>{course}</option>)}
              </select>
            </div>
            <div style={styles.formGrid}>
              <select style={styles.select} name="year" value={form.year} onChange={updateForm}>
                <option value="">Select Year of Study</option>
                {yearOptions.map((year) => <option key={year} value={year}>{year}</option>)}
              </select>
              <select style={styles.select} name="previousEducation" value={form.previousEducation} onChange={updateForm}>
                <option value="">Select Previous Education</option>
                {previousEducationOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="number" name="previousEducationPercentage" placeholder="Previous Education Percentage %" min="0" max="100" value={form.previousEducationPercentage} onChange={(e) => { if (e.target.value === '' || Number(e.target.value) <= 100) updateForm(e); }} />
              <div />
            </div>

            <div style={styles.sectionTitle}>Address & Contact</div>
            <textarea style={styles.textarea} name="permanentAddress" placeholder="Permanent Address" value={form.permanentAddress} onChange={updateForm} />
            <textarea style={styles.textarea} name="currentAddress" placeholder="Current Address (if different)" value={form.currentAddress} onChange={updateForm} />
            <div style={styles.formGrid}>
              <input style={styles.input} type="text" name="emergencyContactName" placeholder="Emergency Contact Name" value={form.emergencyContactName} onChange={updateForm} />
              <input style={styles.input} type="tel" name="emergencyContactNumber" placeholder="Emergency Contact Number" value={form.emergencyContactNumber} onChange={updateForm} />
            </div>

            <div style={styles.sectionTitle}>Additional Information</div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="text" name="bloodGroup" placeholder="Blood Group" value={form.bloodGroup} onChange={updateForm} />
              <input style={styles.input} type="text" name="nationality" placeholder="Nationality" value={form.nationality} onChange={updateForm} />
            </div>
            <div style={styles.formGrid}>
              <div>
                <input style={styles.fileInput} type="file" name="idProof" accept=".pdf,.jpg,.jpeg,.png" onChange={updateForm} />
                <span style={styles.fileLabel}>1st upload file is identification proof</span>
              </div>
              <select style={styles.select} name="guardianType" value={form.guardianType} onChange={updateForm}>
                <option value="">Select Guardian Type</option>
                {guardianOptions.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="text" name="guardianName" placeholder="Guardian / Parent Name" value={form.guardianName} onChange={updateForm} />
              <select style={styles.select} name="guardianOccupation" value={form.guardianOccupation} onChange={updateForm}>
                <option value="">Select Guardian Occupation</option>
                {guardianOccupationOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="tel" name="guardianContact" placeholder="Guardian Contact" value={form.guardianContact} onChange={updateForm} />
              <div />
            </div>

            <div style={styles.sectionTitle}>Login / Access</div>
            <div style={styles.formGrid}>
              <input style={styles.input} type="text" name="username" placeholder="Username" value={form.username} onChange={updateForm} />
              <input style={styles.input} type="password" name="password" placeholder="Password" value={form.password} onChange={updateForm} />
            </div>
            <input style={styles.input} type="password" name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={updateForm} />

            <div style={styles.sectionTitle}>Useful Extras</div>
            <div style={styles.formGrid}>
              <div>
                <input
                  style={styles.fileInput}
                  type="file"
                  name="photo"
                  accept="image/*"
                  capture="environment"
                  onChange={updateForm}
                />
                <span style={styles.fileLabel}>2nd upload file is photo</span>
              </div>
              <div>
                <input
                  style={styles.fileInput}
                  type="file"
                  name="certificates"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  onChange={updateForm}
                />
                <span style={styles.fileLabel}>3rd upload file is certificate</span>
              </div>
            </div>

            <label style={styles.checkboxLabel}>
              <input type="checkbox" name="termsAccepted" checked={form.termsAccepted} onChange={updateForm} />
              I agree to the Terms & Conditions / Declaration
            </label>

            <button style={styles.button} type="submit">{editingStudent !== null ? 'Update' : 'Submit'}</button>
            <button
              style={styles.button}
              type="button"
              onClick={() => {
                setForm(initialStudentForm);
                setSubmitted(false);
                setMessage('');
                setEditingStudent(null);
              }}
            >
              Reset
            </button>
            <button style={styles.button} type="button" onClick={resetAndGoHome}>Back</button>
          </form>

          {submitted && (
            <div style={styles.success}>
              {editingStudent !== null ? 'Student details updated successfully!' : 'Registration submitted successfully!'}
            </div>
          )}
          {message && <div style={message.includes('success') ? styles.success : styles.error}>{message}</div>}
        </div>
      </div>
    </div>
  );
}

export default App;