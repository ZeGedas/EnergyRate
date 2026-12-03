namespace EnergyRate.Models
{
    public class Drink
    {
        public int Id { get; set; }
        public int BrandId { get; set; }
        public Brand? Brand { get; set; }
        
        public string Name { get; set; } = string.Empty;
        public string Flavor { get; set; } = string.Empty;
        public decimal CaffeineMgPer100ml { get; set; }
        public int VolumeMl { get; set; }
        public decimal Price { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public string? ImageUrl { get; set; }
        public double ImageScale { get; set; } = 1.0;
        public double ImageOffsetX { get; set; } = 0;
        public double ImageOffsetY { get; set; } = 0;
        public string ImageBackground { get; set; } = "#101114";

        public List<Review> Reviews { get; set; } = new();
    }
}
