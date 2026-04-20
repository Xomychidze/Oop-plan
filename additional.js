const M = {
  L:  { lbl:'Л',  bg:'#1e1b42', clr:'#a8a3ff', bar:'#7c6ff7', name:'Вы (Лид)', role:'Team Lead',
        desc:'Архитектура, Spring Security, JWT, Controllers, Swagger, @ControllerAdvice, сборка и интеграция',
        tags:['Архитектура','Security','API','Интеграция'] },
  D1: { lbl:'D1', bg:'#0d2820', clr:'#2dd4a0', bar:'#1a9e75', name:'Dev 1', role:'Backend Dev',
        desc:'User-иерархия: Student, Teacher, Admin, Manager — модели, сервисы, репозитории, исключения',
        tags:['User','Student','Teacher','Admin','Manager'] },
  D2: { lbl:'D2', bg:'#2a1608', clr:'#f07c42', bar:'#d85a30', name:'Dev 2', role:'Backend Dev',
        desc:'Course, Mark, Enrollment, ResearchPaper, ResearchProject — модели, сервисы, Design Patterns',
        tags:['Course','Mark','Research','Patterns'] },
};

const weeks = [
  { num:'1', lbl:'Неделя 1 · Дни 1–7 · Фундамент', wBg:'#1e1b42', wClr:'#a8a3ff', phases: [
    { num:'1', title:'Инициализация проекта', days:'День 1–2', clr:'#a8a3ff', bg:'#1e1b42', mems:['L'], tasks:[
      {w:'L', t:'Spring Boot + Gradle/Maven + структура пакетов com.university.*'},
      {w:'L', t:'H2 / PostgreSQL + JPA + application.properties'},
      {w:'L', t:'Git репозиторий + ветки feature/user, feature/course, feature/research'},
      {w:'L', t:'Базовая Spring Security конфигурация (CORS, пустой фильтр)'},
    ]},
    { num:'2', title:'Модели и сущности', days:'День 3–7', clr:'#2dd4a0', bg:'#0d2820', mems:['D1','D2'], tasks:[
      {w:'D1', t:'User (abstract) + UserRole enum + @Inheritance стратегия'},
      {w:'D1', t:'Student, Employee, Teacher, Admin, Manager (@Entity, аннотации)'},
      {w:'D1', t:'UserRepository, StudentRepository, TeacherRepository (JpaRepository)'},
      {w:'D2', t:'Course, Lesson, Enrollment (связи ManyToMany/OneToMany)'},
      {w:'D2', t:'Mark, Transcript сущности'},
      {w:'D2', t:'ResearchPaper, ResearchProject + Researcher interface'},
      {w:'D2', t:'CourseRepository, MarkRepository, ResearchRepository'},
    ]},
  ]},
  { num:'2', lbl:'Неделя 2 · Дни 8–14 · Бизнес-логика + API', wBg:'#0d2820', wClr:'#2dd4a0', phases: [
    { num:'3', title:'Сервисы и бизнес-логика', days:'День 8–11', clr:'#a8a3ff', bg:'#1e1b42', mems:['L','D1','D2'], tasks:[
      {w:'L',  t:'SystemConfig Singleton + Observer (уведомления об оценках)'},
      {w:'D1', t:'UserFactory (Factory Pattern) + AuthService (генерация JWT)'},
      {w:'D1', t:'StudentService: ≤21 кредит, ≤3 провала, регистрация, supervisor (4-й курс)'},
      {w:'D1', t:'TeacherService: выставление оценок, расчёт h-index, LowHIndexException'},
      {w:'D2', t:'CourseService: создание, назначение нескольких Teacher на курс'},
      {w:'D2', t:'MarkService: расчёт GPA, формирование Transcript'},
      {w:'D2', t:'ResearchService + Strategy Pattern (сортировка ResearchPaper)'},
    ]},
    { num:'4', title:'REST Controllers + API', days:'День 12–14', clr:'#a8a3ff', bg:'#1e1b42', mems:['L','D1','D2'], tasks:[
      {w:'L',  t:'AuthController: POST /login, POST /register'},
      {w:'L',  t:'StudentController: GET /students/{id}/transcript, POST /courses/{id}/register'},
      {w:'D1', t:'TeacherController: POST /marks, GET /courses/{id}/students'},
      {w:'D1', t:'ManagerController: POST /courses, POST /assign-teacher, GET /reports'},
      {w:'D2', t:'ResearchController: CRUD + GET /research/papers?sort=citations'},
      {w:'D2', t:'DTO классы для всех endpoints (Request / Response)'},
    ]},
  ]},
  { num:'3', lbl:'Неделя 3 · Дни 15–21 · Финал', wBg:'#2a1608', wClr:'#f07c42', phases: [
    { num:'5', title:'Design Patterns + Exceptions', days:'День 15–17', clr:'#f07c42', bg:'#2a1608', mems:['L','D1','D2'], tasks:[
      {w:'D2', t:'Decorator Pattern: добавление роли Researcher к Student / Teacher'},
      {w:'D2', t:'Strategy Pattern: сортировка ResearchPaper (citations, date, title)'},
      {w:'D1', t:'Кастомные исключения: LowHIndexException, CourseLimitException, NotResearcherException'},
      {w:'L',  t:'@ControllerAdvice — глобальная обработка ошибок + правильные HTTP статусы'},
      {w:'D1', t:'Bean Validation (@Valid, @NotNull, @Size, @Email...)'},
      {w:'L',  t:'Swagger / OpenAPI 3 документация для всех endpoints'},
    ]},
    { num:'6', title:'Security + Frontend (Thymeleaf)', days:'День 18–19', clr:'#4a9eff', bg:'#0d1e2a', mems:['L','D1','D2'], tasks:[
      {w:'L',  t:'JWT фильтр + роль-зависимый доступ (ROLE_STUDENT, ROLE_TEACHER, ROLE_ADMIN)'},
      {w:'L',  t:'Thymeleaf: /login, /dashboard с роль-зависимыми меню'},
      {w:'D1', t:'Thymeleaf: /courses, /students, /transcript'},
      {w:'D2', t:'Thymeleaf: /research, /admin'},
      {w:'L',  t:'Flash-сообщения + страницы ошибок (403, 404, 500)'},
    ]},
    { num:'7', title:'Тесты, документация, презентация', days:'День 20–21', clr:'#e8b84b', bg:'#241c08', mems:['L','D1','D2'], tasks:[
      {w:'D1', t:'Unit-тесты: StudentService, TeacherService (JUnit 5 + Mockito)'},
      {w:'D2', t:'Unit-тесты: CourseService, ResearchService'},
      {w:'L',  t:'Integration-тесты: AuthController, StudentController (MockMvc)'},
      {w:'D2', t:'README.md + Javadoc комментарии'},
      {w:'L',  t:'Финальная презентация + UML (Class, Sequence, Use Case)'},
    ]},
  ]},
];

// Render team
const tgrid = document.getElementById('tgrid');
Object.values(M).forEach(m => {
  const el = document.createElement('div');
  el.className = 'mc';
  const tags = m.tags.map(t => `<span class="mc-tag" style="background:${m.bg};color:${m.clr}">${t}</span>`).join('');
  el.innerHTML = `
    <div class="mc-accent" style="background:${m.bar}"></div>
    <div class="mc-top">
      <div class="av" style="background:${m.bg};color:${m.clr}">${m.lbl}</div>
      <div>
        <div class="mc-name">${m.name}</div>
        <div class="mc-role">${m.role}</div>
      </div>
    </div>
    <div class="mc-desc">${m.desc}</div>
    <div class="mc-tags">${tags}</div>`;
  tgrid.appendChild(el);
});

// Render weeks
const wcon = document.getElementById('wcon');
let idx = 0;
weeks.forEach(w => {
  const ws = document.createElement('div');
  ws.className = 'wsec';
  ws.innerHTML = `
    <div class="whdr">
      <span class="wbadge" style="background:${w.wBg};color:${w.wClr}">${w.num}</span>
      ${w.lbl}
    </div>
    <div class="phases" id="wp${w.num}"></div>`;
  wcon.appendChild(ws);
  const phcon = document.getElementById('wp' + w.num);
  w.phases.forEach(p => {
    const i = idx++;
    const mb = p.mems.map(k => `<span class="mball" style="background:${M[k].bg};color:${M[k].clr}">${M[k].lbl}</span>`).join('');
    const tsk = p.tasks.map(t => `<li class="ti"><span class="tw" style="background:${M[t.w].bg};color:${M[t.w].clr}">${M[t.w].lbl}</span><span>${t.t}</span></li>`).join('');
    const card = document.createElement('div');
    card.className = 'pc';
    card.innerHTML = `
      <div class="phdr" onclick="tog(${i})">
        <div class="pnum" style="background:${p.bg};color:${p.clr}">Э${p.num}</div>
        <div class="pinfo">
          <p class="ptitle">${p.title}</p>
          <p class="pmeta">${p.days} &nbsp;·&nbsp; ${p.tasks.length} задач</p>
        </div>
        <div class="pmems">${mb}</div>
        <span class="chev" id="cv${i}">▶</span>
      </div>
      <div class="pbody" id="bd${i}">
        <ul class="tlist">${tsk}</ul>
        <div class="legend-row">
          <span class="leg-item"><span class="leg-dot" style="background:#7c6ff7"></span>Лид (Вы)</span>
          <span class="leg-item"><span class="leg-dot" style="background:#1a9e75"></span>Dev 1</span>
          <span class="leg-item"><span class="leg-dot" style="background:#d85a30"></span>Dev 2</span>
        </div>
      </div>`;
    phcon.appendChild(card);
  });
});

// Open first phase by default
tog(0);

function tog(i) {
  const b = document.getElementById('bd' + i);
  const c = document.getElementById('cv' + i);
  const o = b.classList.toggle('open');
  c.classList.toggle('open', o);
}

// Tabs
function switchTab(name, el) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('panel-' + name).classList.add('active');
}

// UML zoom
let umlScale = 1;
function zoomUml(delta) {
  umlScale = Math.max(0.3, Math.min(2.5, umlScale + delta));
  document.getElementById('uml').style.transform = `scale(${umlScale})`;
  document.getElementById('zoom-lbl').textContent = Math.round(umlScale * 100) + '%';
}
function resetZoom() { umlScale = 1; zoomUml(0); }