using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;

public class Program
{
    public static void Main()
    {
        Console.OutputEncoding = System.Text.Encoding.UTF8;
        
        Console.WriteLine("   ДЕМОНСТРАЦІЯ РОБОТИ СИСТЕМИ УПРАВЛІННЯ РОЗКЛАДОМ");

        ScheduleManager manager = new ScheduleManager();

        Teacher teacher = new Teacher { Name = "Інокентій Платонович", ContactInfo = "inoktiy@univ.edu" };
        Student student = new Student { Name = "Рагніта Василівна", ContactInfo = "ragnita@mail.com" };

        manager.AddTeacher(teacher);
        manager.AddStudent(student);

        Lesson lesson = new Lesson
        {
            Title = "Програмування C#",
            Day = DayOfWeek.Monday,
            StartTime = new TimeSpan(9, 0, 0),  // 09:00
            EndTime = new TimeSpan(10, 30, 0), // 10:30
            Location = "Аудиторія 302",
            Category = LessonCategory.Practice
        };

        manager.AddLesson(lesson);
        Console.WriteLine("\n[1]: Базові об'єкти (Студент, Викладач, Заняття) успішно створено.");

        // ВЗАЄМОДІЯ ТА РЕЄСТРАЦІЯ 
        manager.AssignTeacherToLesson(teacher.Id, lesson.Id);
        manager.RegisterStudentToLesson(student.Id, lesson.Id);
        Console.WriteLine("[2]: Зв'язки успішно створено .");

        //ОНОВЛЕННЯ ІНФОРМАЦІЇ ПРО ЗАНЯТТЯ 
        lesson.Location = "Аудиторія 501 (Оновлено)";
        manager.UpdateLesson(lesson);
        Console.WriteLine($"[3]: Інформацію про заняття оновлено. Нове місце: {lesson.Location}");

        //ПЕРЕГЛЯД РОЗКЛАДУ ДЛЯ КОНКРЕТНОЇ ОСОБИ 
        Console.WriteLine($"\n[4]: Виведення розкладу для студента: {student.Name}");
        var studentSchedule = manager.GetScheduleForPerson(student.Id);
        foreach (var l in studentSchedule)
        {
            Console.WriteLine($"   -> {l.Title} ({l.Day}, {l.StartTime}-{l.EndTime}) в {l.Location}");
        }

        //ПОШУК ТА ФІЛЬТРАЦІЯ ЗАНЯТЬ 
        Console.WriteLine("\n[5]: Тестування пошуку занять (Фільтр: Понеділок)");
        var searchResults = manager.SearchLessons(day: DayOfWeek.Monday);
        foreach (var l in searchResults)
        {
            Console.WriteLine($"   -> Знайдено заняття: \"{l.Title}\", Тип: {l.Category}, День: {l.Day}");
        }

        //ЗБЕРЕЖЕННЯ ТА ЗАВАНТАЖЕННЯ ДАНИХ (Вимога 5 з ТЗ)
        manager.SaveData();
        Console.WriteLine("\n[6]: Данi записано у файл schedule_data.json!");

        //новий чистий менеджер, щоб довести, що завантаження з файлу працює
        ScheduleManager testLoadManager = new ScheduleManager();
        testLoadManager.LoadData();
       Console.WriteLine(
    "   -> Перевірка завантаження: успішно зчитано занять з файлу: " +
    $"{testLoadManager.SearchLessons().Count()}");
}

public enum LessonCategory { Group, Individual, Lecture, Practice }

public abstract class Person
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;
    public string ContactInfo { get; set; } = string.Empty;
    public List<Guid> RegisteredLessonIds { get; set; } = new List<Guid>();
}

public class Student : Person { }
public class Teacher : Person { }

public class Lesson
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Title { get; set; } = string.Empty;
    public DayOfWeek Day { get; set; }
    public TimeSpan StartTime { get; set; }
    public TimeSpan EndTime { get; set; }
    public string Location { get; set; } = string.Empty;
    public LessonCategory Category { get; set; }
    public Guid TeacherId { get; set; }
    public List<Guid> StudentIds { get; set; } = new List<Guid>();
}

public class ScheduleData
{
    public List<Student> Students { get; set; } = new List<Student>();
    public List<Teacher> Teachers { get; set; } = new List<Teacher>();
    public List<Lesson> Lessons { get; set; } = new List<Lesson>();
}

public class ScheduleManager
{
    private ScheduleData _data = new ScheduleData();
    private const string FilePath = "schedule_data.json";

    public void AddStudent(Student student) => _data.Students.Add(student);
    public void AddTeacher(Teacher teacher) => _data.Teachers.Add(teacher);
    public void AddLesson(Lesson lesson) => _data.Lessons.Add(lesson);

    public void UpdateLesson(Lesson updatedLesson)
    {
        var index = _data.Lessons.FindIndex(l => l.Id == updatedLesson.Id);
        if (index != -1) _data.Lessons[index] = updatedLesson;
    }

    public void RegisterStudentToLesson(Guid studentId, Guid lessonId)
    {
        var student = _data.Students.FirstOrDefault(s => s.Id == studentId);
        var lesson = _data.Lessons.FirstOrDefault(l => l.Id == lessonId);
        if (student != null && lesson != null && !lesson.StudentIds.Contains(studentId))
        {
            lesson.StudentIds.Add(studentId);
            student.RegisteredLessonIds.Add(lessonId);
        }
    }

    public void AssignTeacherToLesson(Guid teacherId, Guid lessonId)
    {
        var teacher = _data.Teachers.FirstOrDefault(t => t.Id == teacherId);
        var lesson = _data.Lessons.FirstOrDefault(l => l.Id == lessonId);
        if (teacher != null && lesson != null)
        {
            lesson.TeacherId = teacherId;
            if (!teacher.RegisteredLessonIds.Contains(lessonId))
            {
                teacher.RegisteredLessonIds.Add(lessonId);
            }
        }
    }

    public IEnumerable<Lesson> GetScheduleForPerson(Guid personId)
    {
        return _data.Lessons.Where(l => l.StudentIds.Contains(personId) || l.TeacherId == personId);
    }

    public IEnumerable<Lesson> SearchLessons(
    DayOfWeek? day = null,
    TimeSpan? time = null,
    Guid? teacherId = null,
    LessonCategory? category = null)
{
    var query = _data.Lessons.AsEnumerable();

    if (day.HasValue) query = query.Where(l => l.Day == day.Value);
    if (time.HasValue) query = query.Where(l => l.StartTime <= time.Value && l.EndTime >= time.Value);
    if (teacherId.HasValue) query = query.Where(l => l.TeacherId == teacherId.Value);
    if (category.HasValue) query = query.Where(l => l.Category == category.Value);

    return query;
}

    public void SaveData()
    {
        string json = JsonSerializer.Serialize(_data, new JsonSerializerOptions { WriteIndented = true });
        File.WriteAllText(FilePath, json);
    }

    public void LoadData()
    {
        if (File.Exists(FilePath))
        {
            string json = File.ReadAllText(FilePath);
            _data = JsonSerializer.Deserialize<ScheduleData>(json) ?? new ScheduleData();
        }
    }
}
}
