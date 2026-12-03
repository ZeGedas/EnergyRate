namespace EnergyRate.Models
{
    public class Brand
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public string? ImageUrl { get; set; }
        public double ImageScale { get; set; } = 1.0;
        public double ImageOffsetX { get; set; } = 0;
        public double ImageOffsetY { get; set; } = 0;
        public string ImageBackground { get; set; } = "#101114";

        public List<Drink> Drinks { get; set; } = new();
    }
}
