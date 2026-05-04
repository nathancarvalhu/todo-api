using System.ComponentModel.DataAnnotations;

namespace ToDoApp.Models
{
    public class TaskItem
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Title { get; set; } = string.Empty;

        public bool IsCompleted { get; set; }

        [Range(1, 3)]
        public int Priority { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
    }
}