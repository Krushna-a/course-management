const api = {
  courses: '/api/courses',
  students: '/api/students',
  enrollments: '/api/enrollments'
};

async function fetchJson(url, opts) {
  const res = await fetch(url, opts);
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || res.statusText);
  }
  return res.headers.get('content-length') === '0' ? null : res.json();
}

async function load() {
  try {
    const [courses, students, enrollments] = await Promise.all([
      fetchJson(api.courses),
      fetchJson(api.students),
      fetchJson(api.enrollments)
    ]);
    renderCourses(courses);
    renderStudents(students);
    renderEnrollments(enrollments);
    populateSelects(courses, students);
  } catch (e) {
    console.error(e);
    alert('Failed to load data: ' + e.message);
  }
}

function renderCourses(courses) {
  const ul = document.getElementById('courseList');
  ul.innerHTML = '';
  if (courses.length === 0) {
    ul.innerHTML = '<li style="color: #999;">No courses available</li>';
    return;
  }
  courses.forEach(c => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${c.code}</strong><br/>${c.title}<br/><small style="color: #666;">${c.description}</small>`;
    ul.appendChild(li);
  });
}

function renderStudents(students) {
  const ul = document.getElementById('studentList');
  ul.innerHTML = '';
  if (students.length === 0) {
    ul.innerHTML = '<li style="color: #999;">No students available</li>';
    return;
  }
  students.forEach(s => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${s.firstName} ${s.lastName}</strong><br/><small style="color: #667eea;">${s.email}</small>`;
    ul.appendChild(li);
  });
}

function renderEnrollments(enrollments) {
  const ul = document.getElementById('enrollmentList');
  ul.innerHTML = '';
  if (enrollments.length === 0) {
    ul.innerHTML = '<li style="color: #999;">No enrollments yet</li>';
    return;
  }
  enrollments.forEach(e => {
    const li = document.createElement('li');
    li.innerHTML = `Enrollment #${e.id}<br/><small style="color: #666;">Student ID: ${e.studentId} | Course ID: ${e.courseId}</small>`;
    ul.appendChild(li);
  });
}

function populateSelects(courses, students) {
  const courseSelect = document.getElementById('courseSelect');
  const studentSelect = document.getElementById('studentSelect');
  courseSelect.innerHTML = '';
  studentSelect.innerHTML = '';
  courses.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.code} — ${c.title}`;
    courseSelect.appendChild(opt);
  });
  students.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.firstName} ${s.lastName}`;
    studentSelect.appendChild(opt);
  });
}

document.getElementById('enrollForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const studentId = Number(document.getElementById('studentSelect').value);
  const courseId = Number(document.getElementById('courseSelect').value);
  try {
    await fetchJson(api.enrollments, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, courseId })
    });
    // reload enrollments
    const enrollments = await fetchJson(api.enrollments);
    renderEnrollments(enrollments);
    alert('✅ Enrolled successfully!');
  } catch (e) {
    console.error(e);
    alert('❌ Failed to enroll: ' + e.message);
  }
});

document.getElementById('addCourseForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const code = document.getElementById('courseCode').value.trim();
  const title = document.getElementById('courseTitle').value.trim();
  const description = document.getElementById('courseDesc').value.trim();
  
  if (!code || !title) {
    alert('❌ Course code and title are required');
    return;
  }
  
  try {
    const newCourse = await fetchJson(api.courses, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, title, description })
    });
    
    // Clear form
    document.getElementById('addCourseForm').reset();
    
    // Reload all data
    const [courses, students, enrollments] = await Promise.all([
      fetchJson(api.courses),
      fetchJson(api.students),
      fetchJson(api.enrollments)
    ]);
    renderCourses(courses);
    populateSelects(courses, students);
    alert('✅ Course added successfully!');
  } catch (e) {
    console.error(e);
    alert('❌ Failed to add course: ' + e.message);
  }
});

document.getElementById('addStudentForm').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  
  if (!firstName || !lastName || !email) {
    alert('❌ All student fields are required');
    return;
  }
  
  try {
    const newStudent = await fetchJson(api.students, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName, email })
    });
    
    // Clear form
    document.getElementById('addStudentForm').reset();
    
    // Reload all data
    const [courses, students, enrollments] = await Promise.all([
      fetchJson(api.courses),
      fetchJson(api.students),
      fetchJson(api.enrollments)
    ]);
    renderStudents(students);
    populateSelects(courses, students);
    alert('✅ Student added successfully!');
  } catch (e) {
    console.error(e);
    alert('❌ Failed to add student: ' + e.message);
  }
});

window.addEventListener('load', load);
