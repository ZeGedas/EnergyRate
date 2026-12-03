namespace EnergyRate.Dtos
{
    public record DrinkResponse(
        int Id,
        int BrandId,
        string Name,
        string Flavor,
        decimal CaffeineMgPer100ml,
        int VolumeMl,
        decimal Price,
        string? ImageUrl,
        double ImageScale,
        double ImageOffsetX,
        double ImageOffsetY,
        string ImageBackground,
        DateTime CreatedAt,
        double? AverageRating,
        int ReviewCount,
        Dictionary<string, string> Links
    );

    public record DrinkCreateRequest(
        string Name,
        string Flavor,
        decimal CaffeineMgPer100ml,
        int VolumeMl,
        decimal Price,
        string? ImageUrl = null,
        double ImageScale = 1.0,
        double ImageOffsetX = 0,
        double ImageOffsetY = 0,
        string ImageBackground = "#101114"
    );

    public record DrinkUpdateRequest(
        string Name,
        string Flavor,
        decimal CaffeineMgPer100ml,
        int VolumeMl,
        decimal Price,
        string? ImageUrl = null,
        double ImageScale = 1.0,
        double ImageOffsetX = 0,
        double ImageOffsetY = 0,
        string ImageBackground = "#101114"
    );

    public class DrinkQuery : PaginationQuery
    {
        public string? Flavor { get; set; }
        public decimal? MinCaffeine { get; set; }
    }
}