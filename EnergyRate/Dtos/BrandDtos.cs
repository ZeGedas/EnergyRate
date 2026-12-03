namespace EnergyRate.Dtos
{
    public record BrandResponse(
        int Id,
        string Name,
        string Country,
        string? Description,
        string? ImageUrl,
        double ImageScale,
        double ImageOffsetX,
        double ImageOffsetY,
        string ImageBackground,
        DateTime CreatedAt,
        Dictionary<string, string> Links
    );

    public record BrandCreateRequest(
        string Name,
        string Country,
        string? Description,
        string? ImageUrl = null,
        double ImageScale = 1.0,
        double ImageOffsetX = 0,
        double ImageOffsetY = 0,
        string ImageBackground = "#101114"
    );

    public record BrandUpdateRequest(
        string Name,
        string Country,
        string? Description,
        string? ImageUrl = null,
        double ImageScale = 1.0,
        double ImageOffsetX = 0,
        double ImageOffsetY = 0,
        string ImageBackground = "#101114"
    );

    public class BrandQuery : PaginationQuery
    {
        public string? Country { get; set; }
    }
}