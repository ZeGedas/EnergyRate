using EnergyRate.Data;
using EnergyRate.Dtos;
using EnergyRate.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using Microsoft.AspNetCore.Authorization;
using EnergyRate.Utils;

namespace EnergyRate.Controllers
{

    [ApiController]
    [Route("api/brands/{brandId:int}/drinks")]
    public class DrinksController : ControllerBase
    {
        private readonly AppDbContext _db;
        public DrinksController(AppDbContext db) => _db = db;

        private record DrinkProjection(
            int Id,
            int BrandId,
            string BrandName,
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
            int ReviewCount
        );

        private DrinkResponse ToResponse(DrinkProjection drink) => new(
            drink.Id,
            drink.BrandId,
            drink.Name,
            drink.Flavor,
            drink.CaffeineMgPer100ml,
            drink.VolumeMl,
            drink.Price,
            drink.ImageUrl,
            drink.ImageScale,
            drink.ImageOffsetX,
            drink.ImageOffsetY,
            drink.ImageBackground,
            drink.CreatedAt,
            drink.AverageRating,
            drink.ReviewCount,
            new Dictionary<string, string>
            {
                ["self"] = Url.Action(
                    nameof(GetOne),
                    new
                    {
                        brandId = drink.BrandId,
                        drinkId = drink.Id
                    }
                )!,
                ["brand"] = Url.Action(
                    "GetOne",
                    "Brands",
                    new { brandId = drink.BrandId }
                )!,
                ["reviews"] = Url.Action(
                    "GetList",
                    "Reviews",
                    new
                    {
                        brandId = drink.BrandId,
                        drinkId = drink.Id
                    }
                ) ?? ""
            });

        private IQueryable<DrinkProjection> Project(IQueryable<Drink> q) => q.Select(drink => new DrinkProjection(
            drink.Id,
            drink.BrandId,
            drink.Brand!.Name,
            drink.Name,
            drink.Flavor,
            drink.CaffeineMgPer100ml,
            drink.VolumeMl,
            drink.Price,
            drink.ImageUrl,
            drink.ImageScale,
            drink.ImageOffsetX,
            drink.ImageOffsetY,
            drink.ImageBackground,
            drink.CreatedAt,
            drink.Reviews.Average(r => (double?)r.Rating),
            drink.Reviews.Count()
        ));

        private async Task<bool> BrandExists(int brandId) => await _db.Brands.AnyAsync(b => b.Id == brandId);

        [HttpGet]
        [Authorize(Roles = "Admin,Member,Guest")]
        [ProducesResponseType(typeof(PagedResult<DrinkResponse>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<PagedResult<DrinkResponse>>> GetList(int brandId, [FromQuery] DrinkQuery query)
        {
            if (!await BrandExists(brandId))
            {
                return NotFound(new { message = $"Brand with ID {brandId} not found" });
            }

            var drinksQuery = _db.Drinks.Where(d => d.BrandId == brandId);

            if (!string.IsNullOrWhiteSpace(query.Flavor))
            {
                drinksQuery = drinksQuery.Where(d => d.Flavor.ToLower() == query.Flavor.ToLower());
            }

            if (query.MinCaffeine.HasValue)
            {
                drinksQuery = drinksQuery.Where(d => d.CaffeineMgPer100ml >= query.MinCaffeine.Value);
            }

            var total = await drinksQuery.CountAsync();
            var raw = await Project(drinksQuery.OrderBy(d => d.Name))
                .Skip((query.Page - 1) * query.PageSize)
                .Take(query.PageSize)
                .ToListAsync();

            return Ok(new PagedResult<DrinkResponse>
            {
                Items = raw.Select(ToResponse).ToList(),
                Page = query.Page,
                PageSize = query.PageSize,
                TotalItems = total
            });
        }

        [HttpGet("{drinkId:int}", Name = "GetDrinkById")]
        [Authorize(Roles = "Admin,Member,Guest")]
        [ProducesResponseType(typeof(DrinkResponse), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<DrinkResponse>> GetOne(int brandId, int drinkId)
        {
            if (!await BrandExists(brandId))
            {
                return NotFound(new { message = $"Brand with ID {brandId} not found" });
            }

            var raw = await Project(_db.Drinks.Where(d => d.Id == drinkId && d.BrandId == brandId)).FirstOrDefaultAsync();

            if (raw is null)
            {
                return NotFound(new { message = $"Drink with ID {drinkId} not found" });
            }

            return Ok(ToResponse(raw));
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        [ProducesResponseType(typeof(DrinkResponse), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult<DrinkResponse>> Create(int brandId, [FromBody] DrinkCreateRequest request)
        {
            if (!await BrandExists(brandId))
            {
                return NotFound(new { message = $"Brand with ID {brandId} not found" });
            }
            
            if (string.IsNullOrWhiteSpace(request.Name))
            {
                return UnprocessableEntity(new { message = "Name is required" });
            }
            if (string.IsNullOrWhiteSpace(request.Flavor))
            {
                return UnprocessableEntity(new { message = "Flavor is required" });
            }
            if (request.CaffeineMgPer100ml < 0)
            {
                return UnprocessableEntity(new { message = "CaffeineMgPer100ml must be non-negative" });
            }
            if (request.VolumeMl <= 0)
            {
                return UnprocessableEntity(new { message = "VolumeMl must be positive" });
            }
            if (request.Price < 0)
            {
                return UnprocessableEntity(new { message = "Price must be non-negative" });
            }

            if (!ImageUrlValidator.IsValid(request.ImageUrl))
            {
                return UnprocessableEntity(new
                {
                    message = "Image URL must be a valid HTTPS URL."
                });
            }
            if (!ImageSettingsValidator.IsValid(
                request.ImageScale,
                request.ImageOffsetX,
                request.ImageOffsetY,
                request.ImageBackground
            ))
            {
                return UnprocessableEntity(new
                {
                    message = "Invalid image settings."
                });
            }

            var alreadyExistsDrink = await _db.Drinks.AnyAsync(d => d.BrandId == brandId && d.Name.ToLower() == request.Name.ToLower());
            if (alreadyExistsDrink)
            {
                return Conflict(new { message = $"Drink with name '{request.Name}' already exists for Brand ID {brandId}." });
            }

            var drink = new Drink
            {
                BrandId = brandId,
                Name = request.Name,
                Flavor = request.Flavor,
                CaffeineMgPer100ml = request.CaffeineMgPer100ml,
                VolumeMl = (int)request.VolumeMl,
                Price = request.Price,
                ImageUrl = ImageUrlValidator.Normalize(request.ImageUrl),
                ImageScale = request.ImageScale,
                ImageOffsetX = request.ImageOffsetX,
                ImageOffsetY = request.ImageOffsetY,
                ImageBackground = request.ImageBackground
            };
            _db.Drinks.Add(drink);
            await _db.SaveChangesAsync();

            var projection = new DrinkProjection(
                drink.Id,
                drink.BrandId,
                (await _db.Brands.FindAsync(drink.BrandId))!.Name,
                drink.Name,
                drink.Flavor,
                drink.CaffeineMgPer100ml,
                drink.VolumeMl,
                drink.Price,
                drink.ImageUrl,
                drink.ImageScale,
                drink.ImageOffsetX,
                drink.ImageOffsetY,
                drink.ImageBackground,
                drink.CreatedAt,
                null,
                0
            );

            return CreatedAtAction(nameof(GetOne), new { brandId, drinkId = drink.Id }, ToResponse(projection));
        }

        [HttpPut("{drinkId:int}")]
        [Authorize(Roles = "Admin")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<IActionResult> Update(int brandId, int drinkId, [FromBody] DrinkUpdateRequest request)
        {
            if (!await BrandExists(brandId))
            {
                return NotFound(new { message = $"Brand with ID {brandId} not found" });
            }
            var drink = await _db.Drinks.FirstOrDefaultAsync(d => d.Id == drinkId && d.BrandId == brandId);
            if (drink is null)
            {
                return NotFound(new { message = $"Drink with ID {drinkId} not found" });
            }
            if (string.IsNullOrWhiteSpace(request.Name))
            {
                return UnprocessableEntity(new { message = "Name is required" });
            }
            if (string.IsNullOrWhiteSpace(request.Flavor))
            {
                return UnprocessableEntity(new { message = "Flavor is required" });
            }
            if (request.CaffeineMgPer100ml < 0)
            {
                return UnprocessableEntity(new { message = "CaffeineMgPer100ml must be non-negative" });
            }
            if (request.VolumeMl <= 0)
            {
                return UnprocessableEntity(new { message = "VolumeMl must be positive" });
            }
            if (request.Price < 0)
            {
                return UnprocessableEntity(new { message = "Price must be non-negative" });
            }

            if (!ImageUrlValidator.IsValid(request.ImageUrl))
            {
                return UnprocessableEntity(new
                {
                    message = "Image URL must be a valid HTTPS URL."
                });
            }
            if (!ImageSettingsValidator.IsValid(
                request.ImageScale,
                request.ImageOffsetX,
                request.ImageOffsetY,
                request.ImageBackground
            ))
            {
                return UnprocessableEntity(new
                {
                    message = "Invalid image settings."
                });
            }

            var duplicateExists = await _db.Drinks.AnyAsync(d =>
                d.BrandId == brandId &&
                d.Id != drinkId &&
                d.Name == request.Name
            );

            if (duplicateExists)
            {
                return Conflict(new
                {
                    message = "A drink with this name already exists for this brand."
                });
            }

            drink.Name = request.Name;
            drink.Flavor = request.Flavor;
            drink.CaffeineMgPer100ml = request.CaffeineMgPer100ml;
            drink.VolumeMl = (int)request.VolumeMl;
            drink.Price = request.Price;
            drink.ImageUrl = ImageUrlValidator.Normalize(request.ImageUrl);
            drink.ImageScale = request.ImageScale;
            drink.ImageOffsetX = request.ImageOffsetX;
            drink.ImageOffsetY = request.ImageOffsetY;
            drink.ImageBackground = request.ImageBackground;
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{drinkId:int}")]
        [Authorize(Roles = "Admin")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int brandId, int drinkId)
        {
            if (!await BrandExists(brandId))
            {
                return NotFound(new { message = $"Brand with ID {brandId} not found" });
            }
            var drink = await _db.Drinks.FirstOrDefaultAsync(d => d.Id == drinkId && d.BrandId == brandId);
            if (drink is null)
            {
                return NotFound(new { message = $"Drink with ID {drinkId} not found" });
            }
            _db.Drinks.Remove(drink);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
