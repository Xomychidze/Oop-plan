import mermaid from 'https://esm.sh/mermaid@11/dist/mermaid.esm.min.mjs';
mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  fontFamily: '"JetBrains Mono", monospace',
  themeVariables: {
    darkMode: true,
    fontSize: '12px',
    fontFamily: '"JetBrains Mono", monospace',
    lineColor: '#4a5070',
    textColor: '#c8cad8',
    primaryColor: '#1e2045',
    primaryTextColor: '#c8cad8',
    primaryBorderColor: '#5a52c8',
    secondaryColor: '#0d2820',
    secondaryTextColor: '#c8cad8',
    secondaryBorderColor: '#2a6e56',
    tertiaryColor: '#2a1a10',
    tertiaryTextColor: '#c8cad8',
    tertiaryBorderColor: '#8a4020',
    background: '#10121a',
    mainBkg: '#1e2045',
    nodeBorder: '#5a52c8',
    clusterBkg: '#12141e',
    titleColor: '#a8a3ff',
    edgeLabelBackground: '#10121a',
  },
});

const diagram = `classDiagram
direction TB

class User {
  <<abstract>>
  -Long id
  -String username
  -String email
  -String password
  -UserRole role
  +login() void
  +logout() void
  +getProfile() UserDTO
}

class Student {
  -int yearOfStudy
  -double gpa
  -int failCount
  -Teacher supervisor
  +registerForCourse(Course) void
  +dropCourse(Course) void
  +getTranscript() Transcript
  +calculateGPA() double
}

class Employee {
  <<abstract>>
  -String position
  -String department
}

class Teacher {
  -int hIndex
  -String academicTitle
  +gradeStudent(Mark) void
  +getCourseStudents(Course) List
  +addMark(Student, Course, Mark) void
  +getHIndex() int
}

class Admin {
  +generateReport() Report
  +viewLogs() List
  +manageUsers() void
  +blockUser(User) void
}

class Manager {
  +createCourse(CourseDTO) Course
  +assignTeacher(Course, Teacher) void
  +generateReports() List
}

class Researcher {
  <<interface>>
  +publishPaper(ResearchPaper) void
  +joinProject(ResearchProject) void
  +getHIndex() int
  +getPapers() List
}

class Course {
  -Long id
  -String name
  -String code
  -int credits
  -String description
  +getEnrolledStudents() List
  +getLessons() List
}

class Lesson {
  -Long id
  -LessonType type
  -String topic
  -LocalDateTime dateTime
  -String room
}

class Mark {
  -Long id
  -double att1
  -double att2
  -double finalExam
  -double totalGrade
  +calculateTotal() double
  +isPassed() boolean
  +getLetterGrade() String
}

class Enrollment {
  -Long id
  -LocalDate enrollDate
  -EnrollmentStatus status
}

class Transcript {
  -Long id
  -double gpa
  -int totalCredits
  -int failCount
  +generate() void
  +export() byte[]
}

class ResearchPaper {
  -Long id
  -String title
  -String journal
  -int citations
  -LocalDate publishDate
  +compareByCitations() int
  +compareByDate() int
}

class ResearchProject {
  -Long id
  -String title
  -ProjectStatus status
  -LocalDate startDate
  -LocalDate endDate
}

class SystemConfig {
  <<Singleton>>
  -static SystemConfig instance
  -String universityName
  -int maxCredits
  -int maxFails
  +getInstance() SystemConfig
  +getMaxCredits() int
  +getMaxFails() int
}

class UserFactory {
  <<Factory>>
  +createUser(UserRole, UserDTO) User
  +createStudent(UserDTO) Student
  +createTeacher(UserDTO) Teacher
}

class SortStrategy {
  <<Strategy>>
  +sort(List~ResearchPaper~) List
}

User <|-- Student
User <|-- Employee
Employee <|-- Teacher
Employee <|-- Admin
Employee <|-- Manager

Student ..|> Researcher : implements
Teacher ..|> Researcher : implements

Student "1" --> "many" Enrollment : has
Course "1" --> "many" Enrollment : contains
Course "1" --> "many" Lesson : has
Course "many" -- "many" Teacher : taught by

Student "1" --> "many" Mark : receives
Course "1" --> "many" Mark : tracks
Student "1" --> "1" Transcript : has
Transcript "1" --> "many" Mark : contains

Researcher "many" -- "many" ResearchProject : participates
Researcher "1" --> "many" ResearchPaper : authors
ResearchProject "1" --> "many" ResearchPaper : produces
Student "many" --> "0..1" Teacher : supervised by

UserFactory ..> User : creates
SystemConfig ..> Course : configures
SortStrategy ..> ResearchPaper : sorts
`;

try {
  const { svg } = await mermaid.render('uml-out', diagram);
  document.getElementById('uml-loading').style.display = 'none';
  document.getElementById('uml').innerHTML = svg;
} catch(e) {
  document.getElementById('uml-loading').textContent = 'Ошибка рендера: ' + e.message;
}
