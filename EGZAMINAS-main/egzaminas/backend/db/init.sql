
DROP TABLE IF EXISTS subjects;
DROP TABLE IF EXISTS students;

CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  course VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subjects (
  id SERIAL PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  credits INTEGER NOT NULL CHECK (credits > 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO students (first_name, last_name, course)
VALUES
('Jonas', 'Jonaitis', 'JavaScript'),
('Ona', 'Onaite', 'React'),
('Petras', 'Petraitis', 'Node.js'),
('Ieva', 'Kazlauskaite', 'JavaScript'),
('Mantas', 'Vaitkus', 'Frontend'),
('Greta', 'Balsyte', 'React'),
('Lukas', 'Jankauskas', 'Backend'),
('Emilija', 'Petrauskaite', 'Frontend');

INSERT INTO subjects (student_id, name, credits)
VALUES
(1, 'JavaScript Programming', 6),
(1, 'HTML/CSS', 4),
(2, 'React Fundamentals', 5),
(2, 'State Management', 4),
(3, 'Node.js Backend', 6),
(3, 'SQL Basics', 5),
(4, 'JavaScript Advanced', 6),
(4, 'REST API', 5),
(5, 'UI Design', 4),
(5, 'Responsive Design', 4),
(6, 'React Hooks', 5),
(6, 'TypeScript', 5),
(7, 'Database Design', 6),
(7, 'Authentication', 5),
(8, 'Tailwind CSS', 4),
(8, 'Accessibility', 3);